export function describeHistoryBundle(node) {
  const bundle = node?.messageHistoryBundle ?? {}
  return {
    mimetype: bundle.mimetype,
    count: bundle.messageCount ?? 0
  }
}
