import { useState, useMemo } from "react";
import { jsPDF } from "jspdf";

const WHATSAPP_REGEX =
  /\[(\d{2}\/\d{2}\/\d{4}),\s*(\d{2}:\d{2}:\d{2})\]\s+\S+\s+\S+:\s+(.+)/i;

const PLACEHOLDER = `[27/04/2026, 15:24:26] user name : macacão zara acetinado efeito plissado p
[27/04/2026, 15:25:10] user name : camisa zara listrada algodão branca pp
[27/04/2026, 15:25:30] user name : camisa zara preta com lurex m`;

function parseText(text) {
  const items = [];
  for (const line of text.split("\n")) {
    const m = line.match(WHATSAPP_REGEX);
    if (m) {
      items.push({ date: m[1], time: m[2], name: m[3].trim().toUpperCase() });
    }
  }
  return items;
}

function buildPDF(products) {
  const PW = 100,
    PH = 150,
    SH = 25,
    PAD = 3;
  const doc = new jsPDF({ unit: "mm", format: [PW, PH] });

  const groups = [];
  for (let i = 0; i < products.length; i += 6)
    groups.push(products.slice(i, i + 6));

  groups.forEach((group, gi) => {
    if (gi > 0) doc.addPage([PW, PH]);

    for (let si = 0; si < 6; si++) {
      const yTop = si * SH;
      const isEmpty = si >= group.length;

      doc.setDrawColor(isEmpty ? 200 : 0);
      doc.setLineWidth(isEmpty ? 0.2 : si === 0 || si === 5 ? 0.5 : 0.3);
      doc.rect(0, yTop, PW, SH, "S");

      if (!isEmpty && si < 5) {
        doc.setDrawColor(180);
        doc.setLineDashPattern([1.5, 1], 0);
        doc.setLineWidth(0.2);
        doc.line(PAD, yTop + SH, PW - PAD, yTop + SH);
        doc.setLineDashPattern([], 0);
      }

      if (!isEmpty) {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(9);
        doc.setTextColor(0);
        const lines = doc.splitTextToSize(group[si].name, PW - PAD * 2);
        const lineH = 3.8;
        const totalH = lines.length * lineH;
        const centerY = yTop + SH / 2 - totalH / 2 + lineH * 0.75;
        lines.forEach((line, li) =>
          doc.text(line, PW / 2, centerY + li * lineH, { align: "center" }),
        );
      }
    }
  });

  const now = new Date();
  const p = (n) => String(n).padStart(2, "0");
  const fname = `etiquetas_${p(now.getDate())}-${p(now.getMonth() + 1)}-${now.getFullYear()}_${p(now.getHours())}-${p(now.getMinutes())}-${p(now.getSeconds())}.pdf`;

  doc.save(fname);
  return fname;
}

function DownloadIcon({ className = "" }) {
  return (
    <svg
      className={className}
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function EyeIcon({ className = "" }) {
  return (
    <svg
      className={className}
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function InfoTile({ label, value }) {
  return (
    <div>
      <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-neutral-500 mb-1">
        {label}
      </div>
      <div className="text-lg font-bold text-paper">{value}</div>
    </div>
  );
}

export default function App() {
  const [text, setText] = useState("");
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState({ msg: "", type: "" });
  const [generating, setGenerating] = useState(false);

  const pages = useMemo(
    () => Math.max(1, Math.ceil(products.length / 6)),
    [products],
  );
  const today = useMemo(() => new Date().toLocaleDateString("pt-BR"), []);

  function handleParse() {
    if (!text.trim()) {
      setStatus({ msg: "Cole o texto do WhatsApp primeiro.", type: "err" });
      return;
    }
    const parsed = parseText(text);
    if (!parsed.length) {
      setStatus({
        msg: "Nenhum produto encontrado. Verifique o formato.",
        type: "err",
      });
      setProducts([]);
      return;
    }
    setProducts(parsed);
    setStatus({
      msg: `${parsed.length} produto(s) prontos para gerar PDF.`,
      type: "ok",
    });
  }

  function handleGenerate() {
    if (!products.length) {
      setStatus({ msg: "Visualize os produtos primeiro.", type: "err" });
      return;
    }
    setGenerating(true);
    setTimeout(() => {
      try {
        const fname = buildPDF(products);
        setStatus({ msg: `PDF "${fname}" baixado com sucesso!`, type: "ok" });
      } catch (e) {
        setStatus({ msg: "Erro ao gerar PDF: " + e.message, type: "err" });
      } finally {
        setGenerating(false);
      }
    }, 80);
  }

  const statusColor =
    status.type === "ok"
      ? "text-lime"
      : status.type === "err"
        ? "text-red-400"
        : "text-neutral-500";

  return (
    <div className="min-h-screen max-w-2xl mx-auto px-6 grid grid-rows-[auto_1fr_auto]">
      {/* Header */}
      <header className="pt-10 pb-8 border-b border-surface2">
        <p className="text-[11px] font-mono uppercase tracking-[0.15em] text-lime mb-2">
          ✦ Elizete Store
        </p>
        <h1 className="font-display font-extrabold leading-[1.05] tracking-tight text-[clamp(1.8rem,5vw,2.6rem)]">
          Gerador de
          <br />
          <span className="text-lime">Etiquetas</span>
        </h1>
        <p className="mt-2 text-sm font-mono text-neutral-500">
          Cole o texto do WhatsApp → baixe o PDF
        </p>
      </header>

      {/* Main */}
      <main className="py-8 flex flex-col gap-6">
        {/* Info strip */}
        <div className="bg-surface border border-surface2 rounded-md p-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <InfoTile label="Formato" value="100×150" />
          <InfoTile label="Tiras" value="6 × 25mm" />
          <InfoTile label="Itens" value={products.length || "—"} />
          <InfoTile label="Páginas" value={products.length ? pages : "—"} />
        </div>

        {/* Textarea */}
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-neutral-500 mb-2">
            Texto do WhatsApp
          </p>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={PLACEHOLDER}
            className="w-full h-56 bg-surface border border-surface2 rounded-md text-paper font-mono text-xs leading-relaxed p-3.5 resize-y outline-none focus:border-lime transition-colors placeholder:text-neutral-600"
          />
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-2.5 items-center">
          <button
            onClick={handleParse}
            className="bg-lime text-ink font-display font-semibold text-sm px-5 py-2.5 rounded-md inline-flex items-center gap-2 hover:bg-lime-dark active:scale-[0.97] transition-all"
          >
            <EyeIcon />
            Visualizar produtos
          </button>
          <button
            onClick={handleGenerate}
            disabled={!products.length || generating}
            className="bg-surface2 text-paper border border-neutral-800 font-display font-semibold text-sm px-5 py-2.5 rounded-md inline-flex items-center gap-2 hover:bg-neutral-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            {generating ? <span className="spinner" /> : <DownloadIcon />}
            {generating ? "Gerando..." : "Baixar PDF"}
          </button>
        </div>

        {/* Status */}
        <div className={`text-xs font-mono min-h-[18px] ${statusColor}`}>
          {status.msg}
        </div>

        {/* Preview list */}
        {products.length > 0 && (
          <div className="bg-surface border border-surface2 rounded-md overflow-hidden">
            <div className="px-3.5 py-2.5 border-b border-surface2 flex justify-between items-center">
              <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-neutral-500">
                Produtos encontrados
              </span>
              <span className="bg-lime text-ink text-[11px] font-mono font-bold px-2 py-0.5 rounded-full">
                {products.length}
              </span>
            </div>
            <div className="max-h-60 overflow-y-auto py-1.5">
              {products.map((p, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2.5 px-3.5 py-1.5 text-xs font-mono text-neutral-200 border-b border-surface2 last:border-b-0 hover:bg-surface2 transition-colors"
                >
                  <span className="text-lime font-medium min-w-[24px] text-[11px]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-surface2 text-[11px] font-mono text-neutral-500 flex justify-between items-center">
        <span>etiquetas 100×150mm</span>
        <span>{today}</span>
      </footer>
    </div>
  );
}
