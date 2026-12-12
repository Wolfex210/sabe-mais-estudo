export type OfflineExercise = { prompt: string; answer: string; label?: string };
export type OfflineSection = { title: string; paragraphs: string[]; exercises?: OfflineExercise[] };
export type OfflineSource = { label: string; url: string };

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[character] ?? character);
}

export function buildOfflineDocument({ title, subject, sections, sources = [] }: { title: string; subject: string; sections: OfflineSection[]; sources?: OfflineSource[] }) {
  const body = sections.map((section) => `<section><h2>${escapeHtml(section.title)}</h2>${section.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}${section.exercises?.length ? `<h3>Exercícios e gabaritos comentados</h3><ol>${section.exercises.map((exercise) => `<li><p><strong>${escapeHtml(exercise.label ?? "Exercício")}</strong></p><p>${escapeHtml(exercise.prompt)}</p><details><summary>Ver gabarito comentado</summary><p>${escapeHtml(exercise.answer)}</p></details></li>`).join("")}</ol>` : ""}</section>`).join("");
  const references = sources.length ? `<section><h2>Fontes de referência</h2><ul>${sources.map((source) => `<li><a href="${escapeHtml(source.url)}">${escapeHtml(source.label)}</a> (acesso à fonte exige internet)</li>`).join("")}</ul></section>` : "";
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)} — Sabe Mais</title><style>body{font-family:system-ui,sans-serif;max-width:800px;margin:auto;padding:24px;line-height:1.65;color:#172554;background:#fff}h1,h2,h3{color:#1d4ed8;line-height:1.25}section{border-bottom:1px solid #bfdbfe;margin-bottom:32px;padding-bottom:24px}li{margin-bottom:20px}details{background:#eff6ff;border-radius:10px;padding:12px}summary{cursor:pointer;font-weight:700}.note{background:#eff6ff;padding:16px;border-radius:12px}@media print{body{padding:0}details{display:block}details>summary{display:none}details>p{display:block}}</style></head><body><header><p>Sabe Mais · material de estudo autorizado no momento do download</p><h1>${escapeHtml(title)}</h1><p><strong>Matéria:</strong> ${escapeHtml(subject)}</p><p class="note">Este arquivo funciona sem internet e não contém seus dados pessoais. Salve-o no aparelho para ler, praticar e imprimir quando quiser.</p></header><main>${body}${references}</main><footer><p>Aprenda mais. Entenda melhor. Vá mais longe.</p></footer></body></html>`;
}

export function downloadOfflineDocument(filename: string, html: string) {
  const url = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
