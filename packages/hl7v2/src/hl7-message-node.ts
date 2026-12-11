import { HL7Segment } from './hl7-segment.js';

/**
 * A node of a message's structure tree, as `HL7Message.buildStructureTree()`
 * builds it: the root (the structure) or a group, holding segments and groups
 * in order.
 */
export class HL7MessageNode {
  /** The structure or group name in the message's version. */
  name: string = '';
  /**
   * The names the same group has in other versions of the message: ORU_R01's
   * `PATIENT_RESULT` is `RESPONSE` in 2.3 (see `is()`).
   */
  aliases: string[] = [];
  /** The segments and groups the node holds, in order. */
  items: (HL7Segment | HL7MessageNode)[] = [];

  /**
   * Creates an empty node.
   *
   * @param name - The structure or group name.
   * @param aliases - The names the group has in other versions.
   */
  constructor(name: string, aliases?: string[]) {
    this.name = name;
    if (aliases) this.aliases = [...aliases];
  }

  /**
   * Whether this node is the group of the given name: its own name, or one it
   * has in another version of the message. ORU_R01's `PATIENT_RESULT` is
   * called `RESPONSE` in 2.3, and is found by either name in every version.
   *
   * @param name - The group name.
   */
  is(name: string): boolean {
    return this.name === name || this.aliases.includes(name);
  }

  /**
   * Returns a segment of the given type among the node's direct items.
   *
   * @param segmentType - The segment ID.
   * @param indexOrAfter - Without it, the first segment of the type is
   *   returned. With a number, the one at that index among them (from 0). With
   *   a segment, the next one of the type after it.
   * @returns The segment, or `undefined` when there is none.
   */
  getSegment(
    segmentType: string,
    indexOrAfter?: number | HL7Segment,
  ): HL7Segment | undefined {
    let k = 0;
    for (let i = 0; i < this.items.length; i++) {
      const seg = this.items[i];
      if (seg instanceof HL7Segment && seg.segmentType === segmentType) {
        if (!indexOrAfter) return seg;
        if (typeof indexOrAfter === 'number') {
          if (indexOrAfter === k++) return seg;
        } else {
          if (indexOrAfter === seg) indexOrAfter = undefined;
        }
      }
    }
  }

  /**
   * As `getSegment()`, searching from the last item backwards.
   *
   * @param segmentType - The segment ID.
   * @param indexOrAfter - An index from the last segment of the type, or the
   *   segment to search before.
   * @returns The segment, or `undefined` when there is none.
   */
  getSegmentFromLast(
    segmentType: string,
    indexOrAfter?: number | HL7Segment,
  ): HL7Segment | undefined {
    let k = 0;
    for (let i = this.items.length - 1; i >= 0; i--) {
      const seg = this.items[i];
      if (seg instanceof HL7Segment && seg.segmentType === segmentType) {
        if (!indexOrAfter) return seg;
        if (typeof indexOrAfter === 'number') {
          if (indexOrAfter === k++) return seg;
        } else {
          if (indexOrAfter === seg) indexOrAfter = undefined;
        }
      }
    }
  }

  /**
   * Returns a child group by name, or by a name it has in another version, so
   * one lookup works across versions (see `is()`). A node carrying the name
   * itself is preferred to one known by it as an alias.
   *
   * @param nodeName - The group name.
   * @param indexOrAfter - Without it, the first matching group is returned.
   *   With a number, the one at that index among the matching ones (from 0).
   *   With a node, the next matching one after it.
   * @returns The group, or `undefined` when there is none.
   *
   * @example
   * ```ts
   * // Finds the group in a 2.3 message (RESPONSE) and in a 2.5 one (PATIENT_RESULT)
   * const result = msg.buildStructureTree().getNode('PATIENT_RESULT');
   * ```
   */
  getNode(
    nodeName: string,
    indexOrAfter?: number | HL7MessageNode,
  ): HL7MessageNode | undefined {
    return pick(this._nodesNamed(nodeName), indexOrAfter);
  }

  /**
   * As `getNode()`, searching from the last item backwards.
   *
   * @param nodeName - The group name.
   * @param indexOrAfter - An index from the last matching group, or the node
   *   to search before.
   * @returns The group, or `undefined` when there is none.
   */
  getNodeFromLast(
    nodeName: string,
    indexOrAfter?: number | HL7MessageNode,
  ): HL7MessageNode | undefined {
    return pick(this._nodesNamed(nodeName).reverse(), indexOrAfter);
  }

  /**
   * Returns the child groups that carry the name; when none does, those known
   * by it as an alias.
   *
   * @param nodeName - The group name.
   */
  protected _nodesNamed(nodeName: string): HL7MessageNode[] {
    const nodes = this.items.filter(
      (x): x is HL7MessageNode => x instanceof HL7MessageNode,
    );
    const named = nodes.filter(x => x.name === nodeName);
    return named.length ? named : nodes.filter(x => x.is(nodeName));
  }
}

function pick(
  nodes: HL7MessageNode[],
  indexOrAfter?: number | HL7MessageNode,
): HL7MessageNode | undefined {
  if (indexOrAfter == null) return nodes[0];
  if (typeof indexOrAfter === 'number') return nodes[indexOrAfter];
  const i = nodes.indexOf(indexOrAfter);
  return i < 0 ? undefined : nodes[i + 1];
}
