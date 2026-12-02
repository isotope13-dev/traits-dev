// A caller-injected repository interface, Prisma-shaped: updateMany here
// reaches the caller's own persistence, not a MongoDB collection.
async function revokeAllTokens(repo, userId) {
  const where = { userId, revokedAt: null };
  return repo.updateMany(where, { revokedAt: new Date() });
}
