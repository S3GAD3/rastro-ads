export const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const headers = ["Prioridad / uso", "Proveedor", "Tipo", "Indicador", "Procedencia", "Relación declarada", "Observación"];
const sourceNames = { dom: "Documento", resource: "Recurso", network: "Tráfico", frame: "Marco publicitario", "ads.txt": "ads.txt" };

export function indicatorRows(report, classification) {
  const rows = [];
  const findings = new Map((report.providerFindings || []).map(f => [f.provider + "|" + f.type + "|" + f.value, f]));
  for (const id of [...classification.observed, ...classification.direct]) {
    const key = "Google|publisher|" + id;
    if (!findings.has(key)) findings.set(key, { provider: "Google", type: "publisher", value: id, sources: [] });
  }
  const observed = new Set(classification.observed), direct = new Set(classification.direct), reseller = new Set(classification.reseller);
  for (const f of findings.values()) {
    const publisher = f.type === "publisher";
    const seen = observed.has(f.value), d = direct.has(f.value), r = reseller.has(f.value);
    const priority = !publisher ? "Medición o administración" : seen && d ? "1 · Observado y DIRECT" : seen ? "2 · Observado" : "Solo declarado DIRECT";
    const source = (f.sources || []).map(s => (sourceNames[s.kind] || s.kind) + " · " + s.detail).join("\n");
    rows.push([priority, f.provider, f.type, f.value, source || "Página o recurso de la carga", [d && "DIRECT", r && "RESELLER"].filter(Boolean).join(" / ") || "—", d && r ? "Declaraciones contradictorias" : !publisher ? "Pivote para contrastar entre sitios" : "Corroborar cuenta y periodo"]);
  }
  return rows.sort((a,b) => a[0].localeCompare(b[0]) || a[1].localeCompare(b[1]) || a[3].localeCompare(b[3]));
}

export function indicatorCsv(rows, report) {
  const quote = value => {
    let s = String(value ?? "");
    if (/^\s*[=+@-]|^[\t\r\n]/.test(s)) s = "'" + s;
    return '"' + s.replaceAll('"', '""') + '"';
  };
  return "\uFEFF" + [["URL analizada", "Análisis UTC", ...headers], ...rows.map(r => [report.page.url, report.analyzedAt, ...r])].map(r => r.map(quote).join(";")).join("\r\n");
}

export function htmlReport({ report, rows, sections, logo, confidence }) {
  const e = escapeHtml;
  const table = rows.length ? `<table><thead><tr>${headers.map(h=>`<th>${e(h)}</th>`).join("")}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(v=>`<td>${e(v)}</td>`).join("")}</tr>`).join("")}</tbody></table>` : "<p>Sin indicadores de proveedor en la adquisición.</p>";
  return `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:"><title>RASTRO ADS · ${e(new URL(report.page.url).hostname)}</title>
<style>*{box-sizing:border-box}body{max-width:1180px;margin:auto;padding:28px;font:15px/1.5 system-ui,sans-serif;color:#183449}header{display:flex;gap:20px;align-items:center;background:#092844;color:white;padding:18px;border-bottom:4px solid #e6a433}header img{width:84px}h1,h2,p{margin:0 0 .6em}h2{font-size:1.15em;color:#174969;margin-top:1.5em}nav{display:flex;gap:8px 18px;flex-wrap:wrap}a{color:#145a83}section p,.summary{white-space:pre-wrap;overflow-wrap:anywhere}table{border-collapse:collapse;width:100%;font-size:.84em}th,td{border:1px solid #bccdd8;text-align:left;vertical-align:top;padding:6px;overflow-wrap:anywhere;white-space:pre-line}th{background:#e3edf4}tr:nth-child(even){background:#f5f8fa}.summary{background:#eef4f7;padding:14px;border-left:4px solid #236c92}@page{size:A4 landscape;margin:12mm}@media print{body{padding:0;font:9pt/1.35 Arial}nav{display:none}thead{display:table-header-group}h2{break-after:avoid}tr{break-inside:avoid}header{background:white;color:#173751}}</style>
<header><img alt="RASTRO ADS" src="${logo}"><div><h1>Informe de monetización publicitaria</h1><div>${e(new URL(report.page.url).hostname)} · ${e(report.analyzedAt)} UTC</div></div></header>
<h2>Valoración de la relación técnica</h2><p class="summary">${e([confidence.label,...confidence.paragraphs,confidence.caution].filter(Boolean).join("\n"))}</p>
<nav><a href="#indicios">Matriz de indicadores</a>${sections.slice(1).map(([title],i)=>`<a href="#s${i+1}">${e(title)}</a>`).join("")}</nav>
<section id="s0"><h2>Datos de adquisición</h2><p>${e(sections[0][1])}</p></section><h2 id="indicios">Matriz de indicadores</h2>${table}
${sections.slice(1).map(([title,body],i)=>`<section id="s${i+1}"><h2>${e(title)}</h2><p>${e(body)}</p></section>`).join("")}</html>`;
}
