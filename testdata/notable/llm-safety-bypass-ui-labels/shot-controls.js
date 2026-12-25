// Per-shot skip control and its localized labels.
const LABELS = {
  "Override the content filters for this shot": ["Substituir os filtros de conteúdo neste plano", "Anular los filtros de contenido para este plano", "覆盖此镜头的内容筛选设置"],
  "shots after this": ["planos depois deste", "planos posteriores a este", "此镜头之后的镜头"],
  "previous shot (←)": ["plano anterior (←)", "plano anterior (←)", "上一镜头（←）"],
  "next shot (→)": ["próximo plano (→)", "siguiente plano (→)", "下一镜头（→）"],
  "split this shot in two": ["dividir este plano em dois", "dividir este plano en dos", "将此镜头一分为二"],
  "merge with the next shot": ["juntar com o próximo plano", "unir con el siguiente plano", "与下一镜头合并"],
};

function shotControls(h, i, cur) {
  return h("select", { value: cur.force, style: "width:auto", title: "Override the content filters for this shot",
    onChange: e => setMeta(i, "force", e.target.value) },
    [h("option", { value: "auto" }, "filters decide"), h("option", { value: "run" }, "always run")]);
}
