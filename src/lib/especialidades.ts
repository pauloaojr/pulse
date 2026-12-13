export type SpecialtyKey =
  | "geral"
  | "cardiologia"
  | "odontologia"
  | "fisioterapia"
  | "psicologia"
  | "neuropsicologia"
  | "psicopedagogia"
  | "fonoaudiologia"
  | "nutricao"
  | "integrativas";

/** Áreas que usam o painel de sessão terapêutica (PsicoPanel). */
export const PSICO_FAMILY: SpecialtyKey[] = ["psicologia", "neuropsicologia", "psicopedagogia"];

export function isPsicoFamily(key: SpecialtyKey | string | null | undefined): boolean {
  return PSICO_FAMILY.includes(String(key || "") as SpecialtyKey);
}

export interface SpecialtyMeta {
  key: SpecialtyKey;
  label: string;
  shortLabel: string;
  cboDefault: string;
  council: string;
  usesBodyMap: boolean;
  description: string;
  soapLabels: { s: string; o: string; a: string; p: string };
  extraDocKind?: "risco_cirurgico" | "plano_odonto" | "relatorio_fisio";
  extraDocLabel?: string;
}

export const SPECIALTIES: Record<SpecialtyKey, SpecialtyMeta> = {
  geral: {
    key: "geral",
    label: "Clínica Médica",
    shortLabel: "Clínica Geral",
    cboDefault: "2251-25",
    council: "CRM",
    usesBodyMap: true,
    description: "Prontuário SOAP com mapa corporal 3D, CID-10 e SIGTAP.",
    soapLabels: {
      s: "S · Subjetivo (queixa e história)",
      o: "O · Objetivo (exame físico)",
      a: "A · Avaliação / Hipótese diagnóstica",
      p: "P · Plano / Conduta médica",
    },
  },
  cardiologia: {
    key: "cardiologia",
    label: "Cardiologia",
    shortLabel: "Cardio",
    cboDefault: "2251-20",
    council: "CRM",
    usesBodyMap: false,
    description: "Coração 3D, exame cardiovascular, ECG, Eco/FEVE, lipídios, CHA₂DS₂-VASc, HAS-BLED e risco cirúrgico.",
    soapLabels: {
      s: "Sintomas cardiovasculares (dispneia, precordialgia, palpitações)",
      o: "Exame físico cardiovascular / exames complementares",
      a: "Hipótese diagnóstica cardiológica",
      p: "Conduta terapêutica, metas pressóricas e retorno",
    },
    extraDocKind: "risco_cirurgico",
    extraDocLabel: "Risco Cirúrgico",
  },
  odontologia: {
    key: "odontologia",
    label: "Odontologia",
    shortLabel: "Odonto",
    cboDefault: "2232-08",
    council: "CRO",
    usesBodyMap: false,
    description: "Arcada Dentária 3D, Odontograma FDI, faces, anamnese e plano de tratamento por dente.",
    soapLabels: {
      s: "Queixa odontológica principal",
      o: "Exame intraoral / extraoral e tecidos moles",
      a: "Diagnóstico odontológico",
      p: "Procedimentos realizados hoje e próximas etapas",
    },
    extraDocKind: "plano_odonto",
    extraDocLabel: "Plano Odonto",
  },
  fisioterapia: {
    key: "fisioterapia",
    label: "Fisioterapia",
    shortLabel: "Fisio",
    cboDefault: "2236-05",
    council: "CREFITO",
    usesBodyMap: true,
    description: "Corpo 3D + EVA (dor 0–10), goniometria (ADM), força MRC, testes especiais e controle de sessões.",
    soapLabels: {
      s: "Relato funcional e limitações nas atividades",
      o: "Inspeção postural, palpação e resposta à sessão",
      a: "Diagnóstico cinético-funcional",
      p: "Evolução do plano terapêutico e exercícios domiciliares",
    },
    extraDocKind: "relatorio_fisio",
    extraDocLabel: "Relatório Fisio",
  },
  psicologia: {
    key: "psicologia",
    label: "Psicologia / Terapia",
    shortLabel: "Psico",
    cboDefault: "2515-10",
    council: "CRP",
    usesBodyMap: false,
    description: "Evolução de sessão terapêutica: demanda, observação clínica, humor 0–10, sinal de risco, abordagem e combinados entre sessões.",
    soapLabels: {
      s: "Demanda e relato do paciente na sessão",
      o: "Observação clínica (humor, afeto, comportamento, discurso)",
      a: "Compreensão / hipótese clínica",
      p: "Intervenções da sessão e combinados até a próxima",
    },
  },
  neuropsicologia: {
    key: "neuropsicologia",
    label: "Neuropsicologia",
    shortLabel: "Neuropsi",
    cboDefault: "2515-45",
    council: "CRP",
    usesBodyMap: false,
    description: "Avaliação e reabilitação neuropsicológica: queixa cognitiva, instrumentos aplicados, achados e plano.",
    soapLabels: {
      s: "Queixa cognitiva / comportamental e história",
      o: "Instrumentos aplicados e observação do desempenho",
      a: "Hipótese / síntese neuropsicológica",
      p: "Próximas etapas da avaliação ou plano de reabilitação",
    },
  },
  psicopedagogia: {
    key: "psicopedagogia",
    label: "Psicopedagogia",
    shortLabel: "Psicoped",
    cboDefault: "2394-25",
    council: "",
    usesBodyMap: false,
    description: "Avaliação e intervenção psicopedagógica: queixa de aprendizagem, instrumentos, observações e plano de intervenção.",
    soapLabels: {
      s: "Queixa escolar / de aprendizagem (família, escola, paciente)",
      o: "Observação, atividades e instrumentos aplicados",
      a: "Hipótese psicopedagógica",
      p: "Plano de intervenção e orientações à família e à escola",
    },
  },
  fonoaudiologia: {
    key: "fonoaudiologia",
    label: "Fonoaudiologia",
    shortLabel: "Fono",
    cboDefault: "2238-10",
    council: "CRFa",
    usesBodyMap: false,
    description: "Avaliação e evolução fonoaudiológica: linguagem, fala, voz, audição, motricidade orofacial e deglutição.",
    soapLabels: {
      s: "Queixa fonoaudiológica e história",
      o: "Avaliação (linguagem, fala, voz, audição, motricidade orofacial, deglutição)",
      a: "Diagnóstico / hipótese fonoaudiológica",
      p: "Conduta, exercícios e orientações para casa",
    },
  },
  nutricao: {
    key: "nutricao",
    label: "Nutrição",
    shortLabel: "Nutri",
    cboDefault: "2237-10",
    council: "CRN",
    usesBodyMap: false,
    description: "Consulta nutricional: hábitos e recordatório alimentar, antropometria, diagnóstico nutricional e plano alimentar.",
    soapLabels: {
      s: "Queixa, objetivos, hábitos e recordatório alimentar",
      o: "Antropometria (peso, altura, IMC, circunferências) e exames",
      a: "Diagnóstico nutricional",
      p: "Plano alimentar, metas e retorno",
    },
  },
  integrativas: {
    key: "integrativas",
    label: "Terapias Integrativas",
    shortLabel: "Integrativas",
    cboDefault: "3221-25",
    council: "",
    usesBodyMap: true,
    description: "Acupuntura, massoterapia, aromaterapia e outras práticas integrativas: queixa, técnica aplicada e resposta.",
    soapLabels: {
      s: "Queixa e objetivo da sessão",
      o: "Avaliação e regiões trabalhadas",
      a: "Percepção do terapeuta",
      p: "Técnica aplicada, resposta e próxima sessão",
    },
  },
};

export const SPECIALTY_LIST: SpecialtyMeta[] = [
  SPECIALTIES.geral,
  SPECIALTIES.cardiologia,
  SPECIALTIES.odontologia,
  SPECIALTIES.fisioterapia,
  SPECIALTIES.psicologia,
  SPECIALTIES.neuropsicologia,
  SPECIALTIES.psicopedagogia,
  SPECIALTIES.fonoaudiologia,
  SPECIALTIES.nutricao,
  SPECIALTIES.integrativas,
];

export function detectSpecialtyKey(
  explicitKey?: string | null,
  professionalRole?: string | null,
  clinicSpecialty?: string | null,
  cboCode?: string | null,
): SpecialtyKey {
  const k = String(explicitKey || "").trim().toLowerCase();
  if (Object.prototype.hasOwnProperty.call(SPECIALTIES, k)) {
    return k as SpecialtyKey;
  }
  // Mesma regra de specialtyFromCbo (server/cbo.mjs).
  const cbo = String(cboCode || "").replace(/\D/g, "");
  if (cbo.startsWith("2232")) return "odontologia";
  if (cbo.startsWith("2236")) return "fisioterapia";
  if (cbo === "225120") return "cardiologia";
  if (cbo === "251545") return "neuropsicologia";
  if (cbo.startsWith("2515")) return "psicologia";
  if (cbo === "239425") return "psicopedagogia";
  if (cbo.startsWith("2238")) return "fonoaudiologia";
  if (cbo.startsWith("2237")) return "nutricao";
  if (cbo.startsWith("3221")) return "integrativas";
  const haystack = `${professionalRole || ""} ${clinicSpecialty || ""}`
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  if (/odonto|dentist|endodont|ortodont|implantodont|periodont|bucal|cro\b/.test(haystack)) {
    return "odontologia";
  }
  if (/cardio|arritm|hemodinam|ecocardi/.test(haystack)) {
    return "cardiologia";
  }
  if (/fisio|pilates|osteopat|quiroprax|reabilit|crefito\b/.test(haystack)) {
    return "fisioterapia";
  }
  if (/neuropsic/.test(haystack)) {
    return "neuropsicologia";
  }
  if (/psicopedag/.test(haystack)) {
    return "psicopedagogia";
  }
  if (/fonoaud|\bfono\b|crfa\b/.test(haystack)) {
    return "fonoaudiologia";
  }
  if (/nutricionist|\bnutricao\b|dietist|\bcrn\b/.test(haystack)) {
    return "nutricao";
  }
  if (/acupunt|massoterap|aromaterap|reiki|holistic|integrativ|constelac|laserterap|harmonizacao energetica/.test(haystack)) {
    return "integrativas";
  }
  if (/psicolog|psicoterap|psicanal|terapeut|terapia|\bcrp\b|saude mental/.test(haystack)) {
    return "psicologia";
  }
  return "geral";
}

// ---------------- ODONTOLOGIA ----------------

export type ToothStatus =
  | "higido"
  | "carie"
  | "restaurado"
  | "canal"
  | "extracao"
  | "implante"
  | "protese"
  | "ausente";

export type ToothFace = "V" | "M" | "O" | "D" | "L";

export interface ToothEntry {
  status: ToothStatus;
  faces?: ToothFace[];
  procedure?: string;
  priceReais?: string;
  note?: string;
}

export interface OdontoData {
  dentition?: "permanente" | "decidua";
  teeth?: Record<string, ToothEntry>;
  anamnese?: {
    sangramentoGengival?: boolean;
    sensibilidade?: boolean;
    bruxismo?: boolean;
    alergiaAnestesico?: boolean;
    gestante?: boolean;
    higiene?: string;
  };
}

export const TOOTH_STATUS_META: Record<
  ToothStatus,
  { label: string; short: string; color: string }
> = {
  higido: { label: "Hígido", short: "OK", color: "#94a3b8" },
  carie: { label: "Cárie", short: "C", color: "#dc2626" },
  restaurado: { label: "Restauração", short: "R", color: "#2563eb" },
  canal: { label: "Endodontia (Canal)", short: "E", color: "#ea580c" },
  extracao: { label: "Extração indicada", short: "X", color: "#991b1b" },
  implante: { label: "Implante", short: "I", color: "#7c3aed" },
  protese: { label: "Prótese / Coroa", short: "P", color: "#b45309" },
  ausente: { label: "Ausente", short: "—", color: "#64748b" },
};

export const TOOTH_FACE_LABEL: Record<ToothFace, string> = {
  V: "Vestibular",
  M: "Mesial",
  O: "Oclusal / Incisal",
  D: "Distal",
  L: "Lingual / Palatina",
};

// ---------------- CARDIOLOGIA ----------------

export interface CardioHeartMark {
  structureId: string;
  label: string;
  kind: "alteracao" | "obstrucao" | "sobrecarga" | "observacao";
  note: string;
}

export interface CardioVascularMark {
  vesselId: string;
  label: string;
  system: "arteria" | "veia";
  kind: "estenose" | "aneurisma" | "trombose" | "insuficiencia" | "pulso_diminuido";
  note: string;
}

export interface CardioData {
  heartMarks?: CardioHeartMark[];
  vascularMarks?: CardioVascularMark[];
  paDir?: string;
  paEsq?: string;
  fc?: string;
  ritmo?: string;
  nyha?: "" | "I" | "II" | "III" | "IV";
  ausculta?: string;
  ecg?: {
    realizado?: boolean;
    ritmo?: string;
    fc?: string;
    prMs?: string;
    qrsMs?: string;
    qtcMs?: string;
    eixo?: string;
    alteracoes?: string;
  };
  eco?: {
    realizado?: boolean;
    fevePct?: string;
    aeMm?: string;
    veDdMm?: string;
    valvas?: string;
    conclusao?: string;
  };
  lipidios?: {
    ct?: string;
    ldl?: string;
    hdl?: string;
    tg?: string;
    hba1c?: string;
  };
  chads?: {
    icc?: boolean;
    has?: boolean;
    idade75?: boolean;
    dm?: boolean;
    avc?: boolean;
    vascular?: boolean;
    idade65?: boolean;
    sexoF?: boolean;
  };
  hasbled?: {
    has?: boolean;
    renalHepatica?: boolean;
    avc?: boolean;
    sangramento?: boolean;
    inrLabil?: boolean;
    idoso65?: boolean;
    drogasAlcool?: boolean;
  };
  riscoCirurgico?: {
    asa?: "" | "ASA I" | "ASA II" | "ASA III" | "ASA IV";
    parecer?: "" | "Liberado" | "Liberado com ressalvas" | "Adiar / Otimizar clínica";
    procedimentoPrevisto?: string;
    recomendacoes?: string;
  };
}

export function calcChadsVasc(c?: CardioData["chads"]): { score: number; hint: string } {
  if (!c) return { score: 0, hint: "Baixo risco tromboembólico" };
  const score =
    (c.icc ? 1 : 0) +
    (c.has ? 1 : 0) +
    (c.idade75 ? 2 : 0) +
    (c.dm ? 1 : 0) +
    (c.avc ? 2 : 0) +
    (c.vascular ? 1 : 0) +
    (c.idade65 && !c.idade75 ? 1 : 0) +
    (c.sexoF ? 1 : 0);
  if (score === 0) return { score, hint: "Baixo risco — sem indicação de anticoagulação" };
  if (score === 1) return { score, hint: "Risco intermediário — considerar anticoagulação oral" };
  return { score, hint: "Alto risco — anticoagulação oral recomendada (salvo contraindicação)" };
}

export function calcHasBled(h?: CardioData["hasbled"]): { score: number; hint: string } {
  if (!h) return { score: 0, hint: "Baixo risco de sangramento" };
  const score =
    (h.has ? 1 : 0) +
    (h.renalHepatica ? 1 : 0) +
    (h.avc ? 1 : 0) +
    (h.sangramento ? 1 : 0) +
    (h.inrLabil ? 1 : 0) +
    (h.idoso65 ? 1 : 0) +
    (h.drogasAlcool ? 1 : 0);
  if (score >= 3) return { score, hint: "Alto risco (≥3) — corrigir fatores modificáveis e acompanhar de perto" };
  return { score, hint: "Risco baixo/moderado de sangramento" };
}

export function classifyFeve(raw?: string): { label: string; tone: "ok" | "warn" | "err" } | null {
  const n = parseFloat(String(raw || "").replace(",", "."));
  if (!Number.isFinite(n) || n <= 0) return null;
  if (n >= 50) return { label: "FEVE preservada", tone: "ok" };
  if (n >= 41) return { label: "FEVE levemente reduzida", tone: "warn" };
  return { label: "FEVE reduzida", tone: "err" };
}

// ---------------- FISIOTERAPIA ----------------

export interface GoniometriaItem {
  articulacao: string;
  movimento: string;
  lado: "D" | "E" | "Bilateral";
  admGraus: string;
  referencia: string;
}

export interface ForcaMrcItem {
  grupo: string;
  lado: "D" | "E" | "Bilateral";
  grau: number;
}

export interface TesteEspecialItem {
  nome: string;
  resultado: "Positivo" | "Negativo" | "Inconclusivo";
  lado: "D" | "E" | "Bilateral";
  obs?: string;
}

export interface FisioData {
  sessaoAtual?: number;
  totalSessoes?: number;
  objetivoCurto?: string;
  evaDor?: number | null;
  goniometria?: GoniometriaItem[];
  forcaMrc?: ForcaMrcItem[];
  testesEspeciais?: TesteEspecialItem[];
  condutas?: string[];
}

export const FISIO_CONDUTAS = [
  "Cinesioterapia",
  "Terapia Manual",
  "Liberação Miofascial",
  "Eletroterapia / TENS",
  "Ultrassom Terapêutico",
  "Laserterapia",
  "Crioterapia",
  "Termoterapia",
  "Bandagem / Kinesio",
  "Pilates Clínico",
  "Treino Proprioceptivo",
  "Mobilização Neural",
];

export const FISIO_GONIOMETRIA_PRESETS: Array<{ articulacao: string; movimento: string; referencia: string }> = [
  { articulacao: "Ombro", movimento: "Flexão", referencia: "0–180°" },
  { articulacao: "Ombro", movimento: "Abdução", referencia: "0–180°" },
  { articulacao: "Ombro", movimento: "Rotação Externa", referencia: "0–90°" },
  { articulacao: "Joelho", movimento: "Flexão", referencia: "0–140°" },
  { articulacao: "Joelho", movimento: "Extensão", referencia: "0°" },
  { articulacao: "Quadril", movimento: "Flexão", referencia: "0–125°" },
  { articulacao: "Tornozelo", movimento: "Dorsiflexão", referencia: "0–20°" },
  { articulacao: "Coluna Cervical", movimento: "Rotação", referencia: "0–80°" },
  { articulacao: "Coluna Lombar", movimento: "Flexão", referencia: "0–60°" },
];

export const FISIO_TESTES_PRESETS = [
  "Lasègue",
  "Neer",
  "Hawkins-Kennedy",
  "Lachman",
  "McMurray",
  "Gaveta Anterior",
  "Phalen",
  "Tinel",
  "Spurling",
  "FABER / Patrick",
];

// ---------------- PSICOLOGIA / TERAPIA ----------------

export type PsicoRisco = "sem" | "baixo" | "moderado" | "alto";

export interface PsicoData {
  sessaoAtual?: number;
  modalidade?: "individual" | "casal" | "familia" | "grupo";
  abordagem?: string;
  humor?: number | null;
  risco?: PsicoRisco;
  riscoObs?: string;
  temas?: string[];
  instrumentos?: string;
  tarefas?: string;
}

export const PSICO_ABORDAGENS = [
  "TCC (Cognitivo-Comportamental)",
  "Psicanálise",
  "Fenomenológico-Existencial",
  "Humanista / Centrada na Pessoa",
  "Gestalt-terapia",
  "Sistêmica",
  "Análise do Comportamento",
  "Junguiana",
  "EMDR",
  "Terapia do Esquema",
  "ACT / DBT",
  "Integrativa",
];

export const PSICO_TEMAS = [
  "Ansiedade",
  "Estresse",
  "Humor deprimido",
  "Autoestima",
  "Relacionamentos",
  "Conflitos familiares",
  "Luto",
  "Trauma",
  "Burnout / trabalho",
  "Autoconhecimento",
  "Tomada de decisão",
  "Sono",
  "Aprendizagem",
];

export const PSICO_RISCO_META: Record<PsicoRisco, { label: string; tone: "ok" | "warn" | "err" }> = {
  sem: { label: "Sem sinais de risco", tone: "ok" },
  baixo: { label: "Risco baixo", tone: "ok" },
  moderado: { label: "Risco moderado", tone: "warn" },
  alto: { label: "Risco alto", tone: "err" },
};

export type SpecialtyData = OdontoData | CardioData | FisioData | PsicoData | Record<string, unknown>;

export function hasSpecialtyContent(key: SpecialtyKey, data: SpecialtyData | undefined | null): boolean {
  if (!data || typeof data !== "object" || key === "geral") return false;
  if (key === "odontologia") {
    const d = data as OdontoData;
    const teethCount = Object.values(d.teeth || {}).filter((t) => t && t.status && t.status !== "higido").length;
    const anam = d.anamnese && Object.values(d.anamnese).some((v) => Boolean(v));
    return teethCount > 0 || Boolean(anam);
  }
  if (key === "cardiologia") {
    const d = data as CardioData;
    return Boolean(
      (d.heartMarks && d.heartMarks.length > 0) || (d.vascularMarks && d.vascularMarks.length > 0) || d.paDir || d.paEsq || d.fc || d.ritmo || d.nyha || d.ausculta ||
      d.ecg?.realizado || d.ecg?.alteracoes || d.eco?.realizado || d.eco?.fevePct ||
      d.lipidios?.ldl || d.lipidios?.ct ||
      calcChadsVasc(d.chads).score > 0 || calcHasBled(d.hasbled).score > 0 ||
      d.riscoCirurgico?.asa || d.riscoCirurgico?.parecer,
    );
  }
  if (isPsicoFamily(key)) {
    const d = data as PsicoData;
    return Boolean(
      d.sessaoAtual || d.abordagem || (d.humor !== null && d.humor !== undefined) || d.risco || d.riscoObs ||
      (d.temas && d.temas.length > 0) || d.instrumentos || d.tarefas,
    );
  }
  if (key === "fisioterapia") {
    const d = data as FisioData;
    return Boolean(
      d.sessaoAtual || d.objetivoCurto || (d.evaDor !== null && d.evaDor !== undefined) ||
      (d.goniometria && d.goniometria.length > 0) ||
      (d.forcaMrc && d.forcaMrc.length > 0) ||
      (d.testesEspeciais && d.testesEspeciais.length > 0) ||
      (d.condutas && d.condutas.length > 0),
    );
  }
  return false;
}

/** Gera linhas legíveis para resumo no histórico e impressão A4. */
export function summarizeSpecialtyLines(key: SpecialtyKey, data: SpecialtyData | undefined | null): string[] {
  if (!hasSpecialtyContent(key, data)) return [];
  const lines: string[] = [];

  if (key === "odontologia") {
    const d = data as OdontoData;
    const entries = Object.entries(d.teeth || {}).filter(([, t]) => t.status && t.status !== "higido");
    if (entries.length) {
      for (const [num, t] of entries) {
        const st = TOOTH_STATUS_META[t.status]?.label || t.status;
        const faces = t.faces?.length ? ` (faces ${t.faces.join("")})` : "";
        const proc = t.procedure ? ` — ${t.procedure}` : "";
        const price = t.priceReais ? ` (R$ ${t.priceReais})` : "";
        const note = t.note ? `: ${t.note}` : "";
        lines.push(`Dente ${num}: ${st}${faces}${proc}${price}${note}`);
      }
    }
    const flags: string[] = [];
    if (d.anamnese?.sangramentoGengival) flags.push("Sangramento gengival");
    if (d.anamnese?.sensibilidade) flags.push("Sensibilidade");
    if (d.anamnese?.bruxismo) flags.push("Bruxismo");
    if (d.anamnese?.alergiaAnestesico) flags.push("Alergia a anestésico");
    if (d.anamnese?.gestante) flags.push("Gestante");
    if (flags.length) lines.push(`Anamnese odonto: ${flags.join(", ")}`);
  }

  if (key === "cardiologia") {
    const d = data as CardioData;
    const vitals: string[] = [];
    if (d.paDir) vitals.push(`PA Dir: ${d.paDir} mmHg`);
    if (d.paEsq) vitals.push(`PA Esq: ${d.paEsq} mmHg`);
    if (d.fc) vitals.push(`FC: ${d.fc} bpm`);
    if (d.ritmo) vitals.push(`Ritmo: ${d.ritmo}`);
    if (d.nyha) vitals.push(`NYHA ${d.nyha}`);
    if (vitals.length) lines.push(vitals.join(" · "));
    if (d.heartMarks?.length) {
      lines.push(`Coração 3D: ${d.heartMarks.map((m) => (m.note ? `${m.label} (${m.note})` : m.label)).join("; ")}`);
    }
    if (d.vascularMarks?.length) {
      lines.push(`Corpo Vascular 3D: ${d.vascularMarks.map((m) => (m.note ? `${m.label} (${m.note})` : m.label)).join("; ")}`);
    }
    if (d.ausculta) lines.push(`Ausculta: ${d.ausculta}`);
    if (d.ecg?.realizado || d.ecg?.alteracoes) {
      const p = [d.ecg.ritmo, d.ecg.fc && `FC ${d.ecg.fc}`, d.ecg.qtcMs && `QTc ${d.ecg.qtcMs}ms`, d.ecg.alteracoes].filter(Boolean);
      lines.push(`ECG: ${p.join(" · ") || "Realizado"}`);
    }
    if (d.eco?.realizado || d.eco?.fevePct) {
      const p = [d.eco.fevePct && `FEVE ${d.eco.fevePct}%`, d.eco.valvas, d.eco.conclusao].filter(Boolean);
      lines.push(`Ecocardiograma: ${p.join(" · ") || "Realizado"}`);
    }
    if (d.lipidios && Object.values(d.lipidios).some(Boolean)) {
      const l = [
        d.lipidios.ct && `CT ${d.lipidios.ct}`,
        d.lipidios.ldl && `LDL ${d.lipidios.ldl}`,
        d.lipidios.hdl && `HDL ${d.lipidios.hdl}`,
        d.lipidios.tg && `TG ${d.lipidios.tg}`,
        d.lipidios.hba1c && `HbA1c ${d.lipidios.hba1c}%`,
      ].filter(Boolean);
      lines.push(`Metabólico: ${l.join(" · ")}`);
    }
    const chads = calcChadsVasc(d.chads);
    const hasb = calcHasBled(d.hasbled);
    if (chads.score > 0 || hasb.score > 0) {
      lines.push(`Escores: CHA₂DS₂-VASc ${chads.score} · HAS-BLED ${hasb.score}`);
    }
    if (d.riscoCirurgico?.asa || d.riscoCirurgico?.parecer) {
      const rc = [d.riscoCirurgico.asa, d.riscoCirurgico.parecer, d.riscoCirurgico.procedimentoPrevisto].filter(Boolean);
      lines.push(`Risco Cirúrgico: ${rc.join(" — ")}`);
    }
  }

  if (key === "fisioterapia") {
    const d = data as FisioData;
    const head: string[] = [];
    if (d.sessaoAtual) head.push(d.totalSessoes ? `Sessão ${d.sessaoAtual}/${d.totalSessoes}` : `Sessão ${d.sessaoAtual}`);
    if (d.evaDor !== null && d.evaDor !== undefined) head.push(`Dor EVA ${d.evaDor}/10`);
    if (d.objetivoCurto) head.push(`Meta: ${d.objetivoCurto}`);
    if (head.length) lines.push(head.join(" · "));
    if (d.goniometria?.length) {
      lines.push(`ADM: ${d.goniometria.map((g) => `${g.articulacao} ${g.movimento} (${g.lado}) ${g.admGraus}°`).join("; ")}`);
    }
    if (d.forcaMrc?.length) {
      lines.push(`Força MRC: ${d.forcaMrc.map((f) => `${f.grupo} (${f.lado}) ${f.grau}/5`).join("; ")}`);
    }
    if (d.testesEspeciais?.length) {
      lines.push(`Testes: ${d.testesEspeciais.map((t) => `${t.nome} (${t.lado}): ${t.resultado}`).join("; ")}`);
    }
    if (d.condutas?.length) {
      lines.push(`Condutas: ${d.condutas.join(", ")}`);
    }
  }

  if (isPsicoFamily(key)) {
    const d = data as PsicoData;
    const head: string[] = [];
    if (d.sessaoAtual) head.push(`Sessão ${d.sessaoAtual}`);
    if (d.modalidade && d.modalidade !== "individual") head.push(`Atendimento ${d.modalidade === "familia" ? "família" : d.modalidade}`);
    if (d.abordagem) head.push(d.abordagem);
    if (d.humor !== null && d.humor !== undefined) head.push(`Humor ${d.humor}/10`);
    if (head.length) lines.push(head.join(" · "));
    if (d.risco) lines.push(`Avaliação de risco: ${PSICO_RISCO_META[d.risco]?.label || d.risco}${d.riscoObs ? ` — ${d.riscoObs}` : ""}`);
    if (d.temas?.length) lines.push(`Temas: ${d.temas.join(", ")}`);
    if (d.instrumentos) lines.push(`Instrumentos: ${d.instrumentos}`);
    if (d.tarefas) lines.push(`Combinados até a próxima: ${d.tarefas}`);
  }

  return lines;
}
