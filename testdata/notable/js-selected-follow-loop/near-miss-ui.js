// near miss: user clicks follow on IDs they selected in the UI, no remote list
export async function followSelected(api, selectedIds, headers) {
  for (const id of selectedIds) {
    await api.follow(id, headers);
  }
}
export async function likeSelected(api, postIds, headers) {
  postIds.forEach(p => api.like(p, headers));
}
