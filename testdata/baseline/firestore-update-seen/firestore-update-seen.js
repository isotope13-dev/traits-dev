export async function markSeen(db, id) {
  await db.doc('thanks/' + id).update({ seen: Date.now() });
}
