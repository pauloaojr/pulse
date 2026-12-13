import React from "react";
import { AlertTriangle, Brain, Smile } from "lucide-react";
import {
  PSICO_ABORDAGENS,
  PSICO_RISCO_META,
  PSICO_TEMAS,
  SPECIALTIES,
  type PsicoData,
  type PsicoRisco,
  type SpecialtyKey,
} from "../../lib/especialidades";
import "../../styles/especialidades.css";

/** Cor do humor 0–10: 0 = muito baixo (vermelho), 10 = muito bom (verde). */
function humorColor(n: number): string {
  if (n <= 2) return "#dc2626";
  if (n <= 4) return "#ea580c";
  if (n <= 6) return "#ca8a04";
  return "#16a34a";
}

const MODALIDADES: Array<{ id: NonNullable<PsicoData["modalidade"]>; label: string }> = [
  { id: "individual", label: "Individual" },
  { id: "casal", label: "Casal" },
  { id: "familia", label: "Família" },
  { id: "grupo", label: "Grupo" },
];

const RISCOS: PsicoRisco[] = ["sem", "baixo", "moderado", "alto"];

/**
 * Painel da sessão terapêutica (psicologia, neuropsicologia e psicopedagogia).
 * Fica junto da evolução: sessão, modalidade, abordagem, humor, avaliação de risco,
 * temas trabalhados, instrumentos e combinados até a próxima sessão.
 */
export const PsicoPanel: React.FC<{
  specialtyKey: SpecialtyKey;
  value: PsicoData;
  onChange: (next: PsicoData) => void;
  firstSessionHumor?: number | null;
}> = ({ specialtyKey, value, onChange, firstSessionHumor = null }) => {
  const temas = value.temas || [];
  const isPsicologia = specialtyKey === "psicologia";
  const titulo =
    specialtyKey === "neuropsicologia"
      ? "Sessão de Neuropsicologia"
      : specialtyKey === "psicopedagogia"
        ? "Sessão de Psicopedagogia"
        : "Sessão de Psicologia / Terapia";

  const toggleTema = (t: string) => {
    const next = temas.includes(t) ? temas.filter((x) => x !== t) : [...temas, t];
    onChange({ ...value, temas: next });
  };

  const humorDelta =
    firstSessionHumor !== null && value.humor !== null && value.humor !== undefined
      ? value.humor - firstSessionHumor
      : null;

  return (
    <div className="esp-card">
      <div className="esp-card-head">
        <div>
          <h4 className="esp-card-title">
            <Brain size={16} /> {titulo}
          </h4>
          <span className="esp-card-sub">
            Registro da sessão para o prontuário de {SPECIALTIES[specialtyKey]?.label || "Psicologia"}. Preencha só o que fizer sentido hoje.
          </span>
        </div>
        {value.sessaoAtual ? <span className="badge badge-info">Sessão {value.sessaoAtual}</span> : null}
      </div>

      <div className="esp-grid-3">
        <div>
          <label className="field-label">Sessão nº</label>
          <input
            type="number"
            min={1}
            className="input"
            placeholder="1"
            value={value.sessaoAtual ?? ""}
            onChange={(e) => onChange({ ...value, sessaoAtual: e.target.value ? Number(e.target.value) : undefined })}
          />
        </div>
        <div>
          <label className="field-label">Modalidade</label>
          <select
            className="select"
            value={value.modalidade || "individual"}
            onChange={(e) => onChange({ ...value, modalidade: e.target.value as PsicoData["modalidade"] })}
          >
            {MODALIDADES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="field-label">Abordagem</label>
          <input
            className="input"
            list="psico-abordagens"
            placeholder="Ex.: TCC, Psicanálise..."
            value={value.abordagem || ""}
            onChange={(e) => onChange({ ...value, abordagem: e.target.value })}
          />
          <datalist id="psico-abordagens">
            {PSICO_ABORDAGENS.map((a) => (
              <option key={a} value={a} />
            ))}
          </datalist>
        </div>
      </div>

      <div className="esp-subbox fisio-eva-wrap">
        <div className="esp-subbox-head">
          <span>
            <Smile size={13} /> Humor relatado (0 = muito ruim · 10 = muito bom)
          </span>
          {humorDelta !== null && (
            <span className={`badge ${humorDelta >= 0 ? "badge-ok" : "badge-warn"}`}>
              vs 1ª sessão ({firstSessionHumor}): {humorDelta > 0 ? `+${humorDelta}` : humorDelta}
            </span>
          )}
        </div>
        <div className="fisio-eva-scale">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => {
            const active = value.humor === n;
            return (
              <button
                key={n}
                type="button"
                className={`fisio-eva-btn${active ? " is-active" : ""}`}
                style={active ? { background: humorColor(n) } : undefined}
                onClick={() => onChange({ ...value, humor: active ? null : n })}
                aria-pressed={active}
              >
                {n}
              </button>
            );
          })}
        </div>
      </div>

      <div className="esp-subbox">
        <div className="esp-subbox-head">
          <span>
            <AlertTriangle size={13} /> Avaliação de risco
          </span>
        </div>
        <div className="esp-chips">
          {RISCOS.map((r) => (
            <button
              key={r}
              type="button"
              className={`esp-chip${value.risco === r ? " is-on" : ""}`}
              onClick={() => onChange({ ...value, risco: value.risco === r ? undefined : r })}
              aria-pressed={value.risco === r}
            >
              {PSICO_RISCO_META[r].label}
            </button>
          ))}
        </div>
        {(value.risco === "moderado" || value.risco === "alto") && (
          <>
            <textarea
              className="input"
              rows={2}
              placeholder="O que foi observado e o que foi combinado (rede de apoio, encaminhamento, contato de emergência)"
              value={value.riscoObs || ""}
              onChange={(e) => onChange({ ...value, riscoObs: e.target.value })}
              style={{ marginTop: 8 }}
            />
            <div className={`esp-alert ${value.risco === "alto" ? "is-err" : "is-warn"}`} style={{ marginTop: 8 }}>
              <div>
                <strong>
                  <AlertTriangle size={12} /> {PSICO_RISCO_META[value.risco].label}
                </strong>
                <div className="esp-card-sub">
                  Registre a conduta de proteção adotada e, se for o caso, o encaminhamento. Em risco iminente, oriente o CVV (188) ou o
                  SAMU (192).
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {isPsicologia && (
        <div className="esp-subbox">
          <div className="esp-subbox-head">
            <span>Temas trabalhados</span>
            {temas.length > 0 && <span className="badge badge-info">{temas.length}</span>}
          </div>
          <div className="esp-chips">
            {PSICO_TEMAS.map((t) => (
              <button
                key={t}
                type="button"
                className={`esp-chip${temas.includes(t) ? " is-on" : ""}`}
                onClick={() => toggleTema(t)}
                aria-pressed={temas.includes(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="esp-grid-2">
        <div>
          <label className="field-label">
            {isPsicologia ? "Instrumentos / escalas aplicados (opcional)" : "Instrumentos e testes aplicados"}
          </label>
          <input
            className="input"
            placeholder={specialtyKey === "psicopedagogia" ? "Ex.: EOCA, provas operatórias, ditado" : "Ex.: BAI, BDI-II, WISC-IV, Bateria Bpa"}
            value={value.instrumentos || ""}
            onChange={(e) => onChange({ ...value, instrumentos: e.target.value })}
          />
        </div>
        <div>
          <label className="field-label">Combinados / tarefas até a próxima sessão</label>
          <input
            className="input"
            placeholder="Ex.: registro de pensamentos, exercício de respiração"
            value={value.tarefas || ""}
            onChange={(e) => onChange({ ...value, tarefas: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
};
