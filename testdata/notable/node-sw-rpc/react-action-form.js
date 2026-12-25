async function submit(base, id) {
  const form = new FormData();
  form.append("$ACTION_REF_1", "");
  form.append("$ACTION_1:0", JSON.stringify({ id, bound: "$@1" }));
  form.append("$ACTION_1:1", JSON.stringify(["hello"]));
  await fetch(base + "/", { method: "POST", body: form });
}
