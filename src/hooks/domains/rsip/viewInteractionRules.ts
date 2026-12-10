import type { RSIPNode, RSIPNodeGroup } from '../../../types';
import { planRSIPViolation } from '../../../domain/rsip';

type ViolationGroupAssessment =
  { status: 'none' } | { status: 'tolerated' | 'collapse'; groupTitle: string };

export function assessViolationGroup(
  node: RSIPNode,
  groups: RSIPNodeGroup[],
  nodes: RSIPNode[] = [node],
): ViolationGroupAssessment {
  const group = groups.find((item) => item.id === node.groupId);
  if (!group || (node.reinforcementLevel ?? 0) > 0) {
    return { status: 'none' };
  }

  return {
    status: planRSIPViolation(node.id, nodes, groups).collapsedGroupIds.has(
      group.id,
    )
      ? 'collapse'
      : 'tolerated',
    groupTitle: group.title,
  };
}

/**
 * The policies an unabsorbed violation of `nodeId` removes besides the node
 * itself: its subtree, plus the members of any group whose fault tolerance the
 * loss exhausts. Without `groups` this is the subtree alone.
 */
export function getViolationDescendants(
  nodes: RSIPNode[],
  nodeId: string,
  groups: RSIPNodeGroup[] = [],
): RSIPNode[] {
  const { removedIds } = planRSIPViolation(nodeId, nodes, groups);
  return nodes.filter((node) => node.id !== nodeId && removedIds.has(node.id));
}
