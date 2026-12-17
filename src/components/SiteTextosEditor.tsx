import React, { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronRight, Eye, EyeOff, RotateCcw, Save } from "lucide-react";
import { api } from "../lib/api";
import { SITE_SECOES, type SiteTextoCtx } from "../lib/site-textos";

/**
 * Estúdio do site → Textos do site.
 * Cada seção abre com os textos que o site mostra hoje (padrão do Pulso ou o da clínica).
 * Campo vazio = volta ao padrão. Seções marcadas como ocultas somem do site.
 */
export const SiteTextosEditor: React.FC<{
  textosSalvos: Record<string, string>;
  secoesSalvas: Record<string, boolean>;
  ctx: SiteTextoCtx;
  onSaved: (msg: string) => void;
}> = ({ textosSalvos, secoesSalvas, ctx, onSaved }) => {
  const [textos, setTextos] = useState<Record<string, string>>({});
  const [secoes, setSecoes] = useState<Record<string, boolean>>({});
  const [aberta, setAberta] = useState<string>("topo");
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    setTextos({ ...textosSalvos });
    setSecoes({ ...secoesSalvas });
  }, [textosSalvos, secoesSalvas]);

  const alterados = useMemo(() => Object.values(textos).filter((v) => v && v.trim()).length, [textos]);

  const salvar = async () => {
    setSalvando(true);
    setErro("");
    try {
      const limpos: Record<string, string> = {};
      for (const [k, v] of Object.entries(textos)) if (v && v.trim()) limpos[k] = v;
      const ocultas: Record<string, boolean> = {};
      for (const [k, v] of Object.entries(secoes)) if (v === false) ocultas[k] = false;
      await api.growth.updateStudioSiteTexts({ texts: limpos, sections: ocultas });
      onSaved("Textos do site salvos.");
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Não foi possível salvar os textos.");
    } finally {
      setSalvando(false);
    }
  };

  return (
    <div style={{ display: "grid", gap: 10 }}>
      <p className="field-hint" style={{ margin: 0 }}>
        Troque qualquer texto do site. Campo em branco usa o texto padrão (aparece em cinza). Dá para usar{" "}
        <code>{"{clinica}"}</code>, <code>{"{cidade}"}</code> e <code>{"{especialidade}"}</code>.
        {alterados > 0 ? ` ${alterados} texto(s) personalizado(s).` : ""}
      </p>

      {SITE_SECOES.map((secao) => {
        const visivel = secoes[secao.id] !== false;
        const isAberta = aberta === secao.id;
        return (
          <div key={secao.id} style={{ border: "1px solid var(--borda)", borderRadius: 8, opacity: visivel ? 1 : 0.7 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "8px 10px" }}>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setAberta(isAberta ? "" : secao.id)}
                aria-expanded={isAberta}
                style={{ fontWeight: 600 }}
              >
                {isAberta ? <ChevronDown size={14} /> : <ChevronRight size={14} />} {secao.titulo}
              </button>
              {secao.ocultavel && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setSecoes({ ...secoes, [secao.id]: !visivel })}
                  aria-pressed={!visivel}
                  title={visivel ? "Esconder esta seção do site" : "Mostrar esta seção no site"}
                >
                  {visivel ? <Eye size={14} /> : <EyeOff size={14} />} {visivel ? "No site" : "Escondida"}
                </button>
              )}
            </div>

            {isAberta && (
              <div style={{ display: "grid", gap: 10, padding: "0 10px 10px" }}>
                {secao.nota && (
                  <p className="field-hint" style={{ margin: 0 }}>
                    {secao.nota}
                  </p>
                )}
                {secao.campos.map((campo) => {
                  const valor = textos[campo.key] || "";
                  const padrao = campo.padrao(ctx);
                  const id = `st-${campo.key.replace(/\./g, "-")}`;
                  return (
                    <div key={campo.key}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
                        <label className="field-label" htmlFor={id}>
                          {campo.label}
                        </label>
                        {valor && (
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            onClick={() => setTextos({ ...textos, [campo.key]: "" })}
                            title="Voltar ao texto padrão"
                          >
                            <RotateCcw size={12} /> Padrão
                          </button>
                        )}
                      </div>
                      {campo.longo || campo.lista ? (
                        <textarea
                          id={id}
                          className="textarea"
                          rows={campo.lista ? 5 : 3}
                          placeholder={padrao}
                          value={valor}
                          onChange={(e) => setTextos({ ...textos, [campo.key]: e.target.value })}
                        />
                      ) : (
                        <input
                          id={id}
                          className="input"
                          placeholder={padrao}
                          value={valor}
                          onChange={(e) => setTextos({ ...textos, [campo.key]: e.target.value })}
                        />
                      )}
                      {campo.dica && <span className="field-hint">{campo.dica}</span>}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}

      {erro && <div className="p360-feedback-err">{erro}</div>}
      <button type="button" className="btn btn-primary" onClick={salvar} disabled={salvando}>
        <Save size={15} /> {salvando ? "Salvando..." : "Salvar textos do site"}
      </button>
    </div>
  );
};

interface Depoimento {
  author: string;
  role: string;
  text: string;
  comEstrelas: boolean;
}

/** Estúdio do site → Depoimentos (o site mostra os 3 primeiros). */
export const DepoimentosEditor: React.FC<{
  salvos: Array<Record<string, unknown>>;
  onSaved: (msg: string) => void;
}> = ({ salvos, onSaved }) => {
  const [itens, setItens] = useState<Depoimento[]>([]);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    setItens(
      (salvos || []).map((d) => ({
        author: String(d.author || d.name || ""),
        role: String(d.role || ""),
        text: String(d.text || ""),
        comEstrelas: Number(d.rating ?? 5) > 0,
      })),
    );
  }, [salvos]);

  const muda = (idx: number, patch: Partial<Depoimento>) => setItens(itens.map((d, i) => (i === idx ? { ...d, ...patch } : d)));

  const salvar = async () => {
    setSalvando(true);
    try {
      const validos = itens.filter((d) => d.author.trim() && d.text.trim());
      await api.growth.updateStudioTestimonials(
        validos.map((d) => ({ author: d.author.trim(), role: d.role.trim(), text: d.text.trim(), rating: d.comEstrelas ? 5 : 0 })),
      );
      onSaved(validos.length ? "Depoimentos salvos." : "Depoimentos removidos: a seção não aparece no site.");
    } finally {
      setSalvando(false);
    }
  };

  return (
    <div style={{ display: "grid", gap: 10 }}>
      <p className="field-hint" style={{ margin: 0 }}>
        O site mostra os 3 primeiros. Publique só depoimentos reais, com autorização de quem escreveu; nome pode ser só as
        iniciais.
      </p>
      {itens.map((d, idx) => (
        <div key={idx} style={{ display: "grid", gap: 6, padding: 10, border: "1px solid var(--borda)", borderRadius: 8 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
            <input className="input" placeholder="Nome ou iniciais (ex.: M. A.)" value={d.author} onChange={(e) => muda(idx, { author: e.target.value })} />
            <input className="input" placeholder="Rótulo (ex.: Paciente)" value={d.role} onChange={(e) => muda(idx, { role: e.target.value })} />
          </div>
          <textarea className="textarea" rows={2} placeholder="Depoimento" value={d.text} onChange={(e) => muda(idx, { text: e.target.value })} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13 }}>
              <input type="checkbox" checked={d.comEstrelas} onChange={(e) => muda(idx, { comEstrelas: e.target.checked })} /> Mostrar 5 estrelas
            </label>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setItens(itens.filter((_, i) => i !== idx))}
              style={{ color: "var(--erro, #dc2626)" }}
            >
              Remover
            </button>
          </div>
        </div>
      ))}
      <div style={{ display: "flex", gap: 8 }}>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setItens([...itens, { author: "", role: "Paciente", text: "", comEstrelas: false }])}>
          + Novo depoimento
        </button>
        <button type="button" className="btn btn-primary btn-sm" onClick={salvar} disabled={salvando}>
          <Save size={14} /> {salvando ? "Salvando..." : "Salvar depoimentos"}
        </button>
      </div>
    </div>
  );
};
