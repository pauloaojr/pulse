import React, { useCallback, useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  Monitor,
  Plus,
  Save,
  Smartphone,
  Trash2,
} from "lucide-react";
import { api, type AdminContextResponse } from "../lib/api";
import { navigate } from "../lib/router";
import { FotosDoSite } from "../components/FotosDoSite";
import { CboPicker } from "../components/CboPicker";
import { faqsPadrao, normalizarFaqs } from "../lib/faqs-padrao";
import { DepoimentosEditor, SiteTextosEditor } from "../components/SiteTextosEditor";

type StudioTab = "identidade" | "textos" | "fotos" | "pix" | "servicos" | "equipe" | "depoimentos" | "faqs";

interface StudioPayload {
  clinic: Record<string, unknown>;
  services: Array<{
    id: string;
    title: string;
    durationMin: number;
    priceCents: number;
    depositCents: number;
    category?: string;
    active?: boolean;
  }>;
  professionals: Array<{
    id: string;
    name: string;
    role: string;
    councilCode?: string;
    registry?: string;
    specialty?: string;
    roomName?: string;
  }>;
  faqs?: Array<{ q: string; a: string }>;
}

const PALETTES = [
  { key: "azul", label: "Azul Clínico", swatch: "var(--acao)" },
  { key: "esmeralda", label: "Esmeralda Saúde", swatch: "var(--ok)" },
  { key: "grafite", label: "Grafite Editorial", swatch: "var(--tinta)" },
  { key: "vinho", label: "Vinho Boutique", swatch: "var(--perigo)" },
];

export const AdminSiteStudio: React.FC<{
  context: AdminContextResponse | null;
  onRefreshContext?: () => void;
}> = ({ context, onRefreshContext }) => {
  const [data, setData] = useState<StudioPayload | null>(null);
  const [tab, setTab] = useState<StudioTab>("identidade");
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [previewRev, setPreviewRev] = useState(1);
  const [savedMsg, setSavedMsg] = useState("");
  const [saving, setSaving] = useState(false);

  const [clinicForm, setClinicForm] = useState({
    name: "",
    cnes: "",
    cnpj: "",
    specialty: "",
    tagline: "",
    heroHeadline: "",
    heroSubheadline: "",
    palette: "azul",
    primaryColor: "",
    phone: "",
    whatsapp: "",
    address: "",
    pixKey: "",
    pixMerchantName: "",
    pixMerchantCity: "",
    depositPolicy: "",
    tvNotice: "",
    openingHoursLabel: "",
  });

  const [newProf, setNewProf] = useState({ name: "", role: "", councilCode: "", cboCode: "", roomName: "Consultorio 03" });
  const [faqs, setFaqs] = useState<Array<{ q: string; a: string }>>([]);
  /** "padrao" = a clínica nunca salvou: o editor mostra as perguntas padrão que já aparecem no site. */
  const [faqsOrigem, setFaqsOrigem] = useState<"salvas" | "padrao" | "ocultas">("salvas");

  const loadStudio = useCallback(async () => {
    const res = (await api.growth.getStudio()) as unknown as StudioPayload;
    setData(res);
    const c = res.clinic || {};
    setClinicForm({
      name: String(c.name || ""),
      cnes: String(c.cnes || ""),
      cnpj: String(c.cnpj || ""),
      specialty: String(c.specialty || ""),
      tagline: String(c.tagline || ""),
      heroHeadline: String(c.heroHeadline || ""),
      heroSubheadline: String(c.heroSubheadline || ""),
      palette: String(c.palette || "azul"),
      primaryColor: String(c.primaryColor || ""),
      phone: String(c.phone || ""),
      whatsapp: String(c.whatsapp || ""),
      address: String(c.address || ""),
      pixKey: String(c.pixKey || ""),
      pixMerchantName: String(c.pixMerchantName || ""),
      pixMerchantCity: String(c.pixMerchantCity || ""),
      depositPolicy: String(c.depositPolicy || ""),
      tvNotice: String(c.tvNotice || ""),
      openingHoursLabel: String(c.openingHoursLabel || ""),
    });
    const cf = (res.clinic || {}) as Record<string, unknown>;
    const salvas = normalizarFaqs(cf.faqs);
    if (salvas.length > 0) {
      setFaqs(salvas);
      setFaqsOrigem("salvas");
    } else if (cf.faqsHidden) {
      setFaqs([]);
      setFaqsOrigem("ocultas");
    } else {
      setFaqs(faqsPadrao(String(cf.depositPolicy || "")));
      setFaqsOrigem("padrao");
    }
  }, []);

  useEffect(() => {
    loadStudio();
  }, [loadStudio, context?.clinic?.id]);

  const notifySaved = (msg: string) => {
    setSavedMsg(msg);
    setPreviewRev((r) => r + 1);
    onRefreshContext?.();
    window.setTimeout(() => setSavedMsg(""), 2500);
  };

  const handleSaveClinic = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.growth.updateStudioClinic(clinicForm);
      await loadStudio();
      notifySaved("Landing Page atualizada ao vivo.");
    } finally {
      setSaving(false);
    }
  };

  const handleAddProf = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProf.name.trim()) return;
    await api.growth.createProfessional({ ...newProf, registry: newProf.councilCode });
    setNewProf({ name: "", role: "", councilCode: "", cboCode: "", roomName: "Consultório 03" });
    await loadStudio();
    notifySaved("Profissional adicionado à equipe.");
  };

  const handleSaveFaqs = async () => {
    const validas = faqs.filter((f) => f.q.trim() && f.a.trim());
    await api.growth.updateStudioFaqs(validas.map((f) => ({ q: f.q.trim(), a: f.a.trim() })));
    await loadStudio();
    notifySaved(validas.length ? "Perguntas frequentes salvas." : "Perguntas frequentes removidas: a seção não aparece mais no site.");
  };

  const moverFaq = (idx: number, delta: number) => {
    const alvo = idx + delta;
    if (alvo < 0 || alvo >= faqs.length) return;
    const next = [...faqs];
    [next[idx], next[alvo]] = [next[alvo], next[idx]];
    setFaqs(next);
  };

  const slug = String(data?.clinic?.slug || context?.clinic?.slug || "dra-helena-vilar");
  const previewUrl = `/c/${encodeURIComponent(slug)}?v=${previewRev}`;

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div className="page-head">
        <div>
          <span className="page-eyebrow">Mini-PageCraft Ao Vivo</span>
          <h1 className="page-title">Estúdio do site</h1>
          <p className="page-sub">
            Edite headline, paleta, chave Pix, procedimentos e equipe vendo a Landing Page pública atualizar ao lado.
          </p>
        </div>
        <div className="page-actions">
          <div style={{ display: "inline-flex", gap: 4 }}>
            <button
              type="button"
              className={`btn btn-sm ${viewport === "desktop" ? "btn-primary" : "btn-secondary"}`}
              onClick={() => setViewport("desktop")}
            >
              <Monitor size={14} /> Desktop
            </button>
            <button
              type="button"
              className={`btn btn-sm ${viewport === "mobile" ? "btn-primary" : "btn-secondary"}`}
              onClick={() => setViewport("mobile")}
            >
              <Smartphone size={14} /> 390px
            </button>
          </div>
          <a href={`/c/${encodeURIComponent(slug)}`} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
            <ExternalLink size={14} /> Abrir site
          </a>
        </div>
      </div>

      {savedMsg && <div className="p360-feedback-ok">{savedMsg}</div>}

      <div className="split-5-7">
        <div className="panel" style={{ padding: 18, display: "grid", gap: 14 }}>
          <div className="seg-tabs" style={{ marginBottom: 0 }}>
            {(
              [
                ["identidade", "Identidade"],
                ["textos", "Textos do site"],
                ["fotos", "Fotos"],
                ["pix", "Paleta & Pix"],
                ["servicos", "Serviços"],
                ["equipe", "Equipe"],
                ["depoimentos", "Depoimentos"],
                ["faqs", "FAQs"],
              ] as Array<[StudioTab, string]>
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                className={`seg-tab${tab === k ? " is-active" : ""}`}
                onClick={() => setTab(k)}
              >
                {lbl}
              </button>
            ))}
          </div>

          {tab === "identidade" && (
            <form onSubmit={handleSaveClinic} style={{ display: "grid", gap: 10 }}>
              <div>
                <label className="field-label">Nome da clínica</label>
                <input
                  className="input"
                  value={clinicForm.name}
                  onChange={(e) => setClinicForm({ ...clinicForm, name: e.target.value })}
                />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div>
                  <label className="field-label" htmlFor="studio-cnes">CNES da unidade</label>
                  <input id="studio-cnes" className="input" inputMode="numeric" maxLength={9} value={clinicForm.cnes}
                    onChange={(e) => setClinicForm({ ...clinicForm, cnes: e.target.value })} />
                </div>
                <div>
                  <label className="field-label" htmlFor="studio-cnpj">CNPJ da unidade</label>
                  <input id="studio-cnpj" className="input" inputMode="numeric" maxLength={18} value={clinicForm.cnpj}
                    onChange={(e) => setClinicForm({ ...clinicForm, cnpj: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="field-label">Especialidade</label>
                <input
                  className="input"
                  value={clinicForm.specialty}
                  onChange={(e) => setClinicForm({ ...clinicForm, specialty: e.target.value })}
                />
              </div>
              <div>
                <label className="field-label">Headline principal (Hero)</label>
                <textarea
                  className="textarea"
                  rows={2}
                  value={clinicForm.heroHeadline}
                  onChange={(e) => setClinicForm({ ...clinicForm, heroHeadline: e.target.value })}
                />
              </div>
              <div>
                <label className="field-label">Subheadline</label>
                <textarea
                  className="textarea"
                  rows={2}
                  value={clinicForm.heroSubheadline}
                  onChange={(e) => setClinicForm({ ...clinicForm, heroSubheadline: e.target.value })}
                />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div>
                  <label className="field-label" htmlFor="studio-phone">Telefone</label>
                  <input id="studio-phone" className="input" inputMode="tel" value={clinicForm.phone}
                    onChange={(e) => setClinicForm({ ...clinicForm, phone: e.target.value })} />
                </div>
                <div>
                  <label className="field-label" htmlFor="studio-whats">WhatsApp</label>
                  <input id="studio-whats" className="input" inputMode="tel" value={clinicForm.whatsapp}
                    onChange={(e) => setClinicForm({ ...clinicForm, whatsapp: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="field-label" htmlFor="studio-horario">Horário de atendimento (como aparece no site)</label>
                <input id="studio-horario" className="input" placeholder="Ex.: Segunda a sexta, 8h às 21h · Sábado, 8h às 14h"
                  value={clinicForm.openingHoursLabel}
                  onChange={(e) => setClinicForm({ ...clinicForm, openingHoursLabel: e.target.value })} />
              </div>
              <div>
                <label className="field-label">Endereço completo</label>
                <input
                  className="input"
                  value={clinicForm.address}
                  onChange={(e) => setClinicForm({ ...clinicForm, address: e.target.value })}
                />
              </div>
              <div>
                <label className="field-label">Aviso do Modo TV</label>
                <input
                  className="input"
                  value={clinicForm.tvNotice}
                  onChange={(e) => setClinicForm({ ...clinicForm, tvNotice: e.target.value })}
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                <Save size={15} /> {saving ? "Salvando..." : "Salvar identidade"}
              </button>
            </form>
          )}

          {tab === "textos" && data && (
            <SiteTextosEditor
              textosSalvos={(data.clinic.siteTexts as Record<string, string>) || {}}
              secoesSalvas={(data.clinic.siteSections as Record<string, boolean>) || {}}
              ctx={{
                clinica: String(data.clinic.name || ""),
                cidade: [data.clinic.city, data.clinic.state].filter(Boolean).join(", "),
                especialidade: String(data.clinic.specialty || ""),
                comSinal: Boolean(data.clinic.depositRequired),
                politicaSinal: String(data.clinic.depositPolicy || ""),
                proximoHorario: "",
                servicos: (data.services || []).filter((sv) => sv.active !== false).map((sv) => String((sv as { name?: string }).name || sv.title || "")),
              }}
              onSaved={async (msg) => {
                await loadStudio();
                notifySaved(msg);
              }}
            />
          )}

          {tab === "depoimentos" && data && (
            <DepoimentosEditor
              salvos={(data.clinic.testimonials as Array<Record<string, unknown>>) || []}
              onSaved={async (msg) => {
                await loadStudio();
                notifySaved(msg);
              }}
            />
          )}

          {tab === "fotos" && (
            <FotosDoSite
              onChanged={() => {
                setPreviewRev((r) => r + 1);
                onRefreshContext?.();
              }}
            />
          )}

          {tab === "pix" && (
            <form onSubmit={handleSaveClinic} style={{ display: "grid", gap: 12 }}>
              <div>
                <label className="field-label">Paleta curada</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {PALETTES.map((p) => (
                    <button
                      key={p.key}
                      type="button"
                      className="btn btn-secondary btn-sm"
                      style={{
                        justifyContent: "flex-start",
                        borderColor: clinicForm.palette === p.key ? p.swatch : "var(--borda)",
                        borderWidth: clinicForm.palette === p.key ? 2 : 1,
                      }}
                      onClick={() =>
                        setClinicForm({ ...clinicForm, palette: p.key })
                      }
                    >
                      <span
                        style={{
                          width: 12,
                          height: 12,
                          borderRadius: 99,
                          background: p.swatch,
                          display: "inline-block",
                        }}
                      />
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="field-label">Chave Pix da clínica</label>
                <input
                  className="input mono"
                  value={clinicForm.pixKey}
                  onChange={(e) => setClinicForm({ ...clinicForm, pixKey: e.target.value })}
                />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <div>
                  <label className="field-label">Nome recebedor Pix</label>
                  <input
                    className="input"
                    value={clinicForm.pixMerchantName}
                    onChange={(e) => setClinicForm({ ...clinicForm, pixMerchantName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="field-label">Cidade Pix</label>
                  <input
                    className="input"
                    value={clinicForm.pixMerchantCity}
                    onChange={(e) => setClinicForm({ ...clinicForm, pixMerchantCity: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="field-label">Política de sinal Pix (exibida no agendamento)</label>
                <textarea
                  className="textarea"
                  rows={2}
                  value={clinicForm.depositPolicy}
                  onChange={(e) => setClinicForm({ ...clinicForm, depositPolicy: e.target.value })}
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                <Save size={15} /> Salvar Paleta & Pix
              </button>
            </form>
          )}

          {tab === "servicos" && (
            <div className="panel" style={{ display: "grid", gap: 10, padding: 14 }}>
              <p className="panel-title" style={{ margin: 0 }}>Os serviços agora têm tela própria</p>
              <p className="panel-sub" style={{ margin: 0 }}>
                Preço, duração, sinal e código SUS ficam em <strong>Serviços</strong>. O site mostra os que estão marcados como
                &ldquo;Mostrar no site&rdquo;. {(data?.services || []).filter((x) => x.active !== false).length} ativos hoje.
              </p>
              <button type="button" className="btn btn-primary btn-sm" style={{ justifySelf: "start" }} onClick={() => navigate("/admin/servicos")}>
                Abrir Serviços
              </button>
            </div>
          )}

          {tab === "equipe" && (
            <div style={{ display: "grid", gap: 12 }}>
              <p className="field-hint" style={{ margin: 0 }}>
                Médico ou dentista que vai entrar no sistema: cadastre em Configurações → Funcionários, com a equipe Consultório. O cadastro
                dele na agenda e no site nasce junto. Aqui é para quem só aparece no site.
              </p>
              <form onSubmit={handleAddProf} style={{ display: "grid", gap: 8 }}>
                <input
                  className="input"
                  placeholder="Nome do profissional"
                  value={newProf.name}
                  onChange={(e) => setNewProf({ ...newProf, name: e.target.value })}
                  required
                />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  <input
                    className="input"
                    placeholder="Especialidade / Cargo"
                    value={newProf.role}
                    onChange={(e) => setNewProf({ ...newProf, role: e.target.value })}
                  />
                  <input
                    className="input mono"
                    placeholder="CRM / CRO"
                    value={newProf.councilCode}
                    onChange={(e) => setNewProf({ ...newProf, councilCode: e.target.value })}
                  />
                </div>
                <div><span className="field-label">CBO do profissional</span><CboPicker required value={newProf.cboCode || ""} onChange={(cboCode) => setNewProf({ ...newProf, cboCode })} /></div>
                <button type="submit" className="btn btn-primary btn-sm">
                  <Plus size={14} /> Adicionar profissional
                </button>
              </form>
              {(data?.professionals || []).map((p) => (
                <div
                  key={p.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "8px 10px",
                    border: "1px solid var(--borda)",
                    borderRadius: 8,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{p.name}</div>
                    <div style={{ fontSize: 12, color: "var(--tinta-2)" }}>
                      {p.role} {p.registry || p.councilCode ? `· ${p.registry || p.councilCode}` : ""}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="pulso-icon-btn"
                    onClick={async () => {
                      await api.growth.deleteProfessional(p.id);
                      await loadStudio();
                      notifySaved("Profissional removido.");
                    }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === "faqs" && (
            <div style={{ display: "grid", gap: 10 }}>
              {faqsOrigem === "padrao" && (
                <p className="field-hint" style={{ margin: 0 }}>
                  Estas são as perguntas padrão que aparecem hoje no site. Edite, remova ou acrescente e clique em Salvar.
                </p>
              )}
              {faqsOrigem === "ocultas" && faqs.length === 0 && (
                <p className="field-hint" style={{ margin: 0 }}>
                  A seção de perguntas frequentes está escondida do site. Acrescente uma pergunta e salve para ela voltar.
                </p>
              )}
              {faqs.length === 0 && faqsOrigem !== "ocultas" && (
                <p className="field-hint" style={{ margin: 0 }}>
                  Sem perguntas: ao salvar, a seção de perguntas frequentes deixa de aparecer no site.
                </p>
              )}
              {faqs.map((f, idx) => (
                <div key={idx} style={{ display: "grid", gap: 6, padding: 10, border: "1px solid var(--borda)", borderRadius: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                    <strong style={{ fontSize: 12, color: "var(--tinta-2)" }}>Pergunta {idx + 1}</strong>
                    <div style={{ display: "inline-flex", gap: 4 }}>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => moverFaq(idx, -1)}
                        disabled={idx === 0}
                        aria-label={`Subir a pergunta ${idx + 1}`}
                        title="Subir"
                      >
                        <ArrowUp size={14} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => moverFaq(idx, 1)}
                        disabled={idx === faqs.length - 1}
                        aria-label={`Descer a pergunta ${idx + 1}`}
                        title="Descer"
                      >
                        <ArrowDown size={14} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => setFaqs(faqs.filter((_, i) => i !== idx))}
                        aria-label={`Remover a pergunta ${idx + 1}`}
                        title="Remover"
                        style={{ color: "var(--erro, #dc2626)" }}
                      >
                        <Trash2 size={14} /> Remover
                      </button>
                    </div>
                  </div>
                  <input
                    className="input"
                    placeholder="Pergunta"
                    value={f.q}
                    onChange={(e) => {
                      const next = [...faqs];
                      next[idx] = { ...f, q: e.target.value };
                      setFaqs(next);
                    }}
                  />
                  <textarea
                    className="textarea"
                    rows={2}
                    placeholder="Resposta"
                    value={f.a}
                    onChange={(e) => {
                      const next = [...faqs];
                      next[idx] = { ...f, a: e.target.value };
                      setFaqs(next);
                    }}
                  />
                </div>
              ))}
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setFaqs([...faqs, { q: "", a: "" }])}
                >
                  <Plus size={14} /> Nova pergunta
                </button>
                <button type="button" className="btn btn-primary btn-sm" onClick={handleSaveFaqs}>
                  <Save size={14} /> Salvar FAQs
                </button>
              </div>
            </div>
          )}
        </div>

        <div
          className="studio-frame-wrap"
        >
          <iframe
            key={previewRev}
            src={previewUrl}
            title="Preview ao vivo da Landing Page"
            style={{
              width: viewport === "mobile" ? 390 : "100%",
              height: 680,
              border: "1px solid var(--borda)",
              borderRadius: 12,
              background: "var(--papel)",
              transition: "width 0.2s ease",
            }}
          />
        </div>
      </div>
    </div>
  );
};
