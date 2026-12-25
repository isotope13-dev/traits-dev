const strippedBlockedBy = [];
for (const topic of topics) {
  const blockers = topic.task?.blockedBy;
  if (!blockers) continue;
  strippedBlockedBy.push({ id: topic.id, ids: blockers });
}
