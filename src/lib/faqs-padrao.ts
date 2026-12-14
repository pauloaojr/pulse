/** Pergunta frequente no formato do editor do site. */
export interface FaqEditavel {
  q: string;
  a: string;
}

/**
 * Perguntas que o site mostra enquanto a clínica não salvou as dela.
 * O Estúdio do site abre com estas mesmas perguntas, para que o que aparece
 * no site seja exatamente o que está no editor.
 */
export function faqsPadrao(depositPolicy?: string | null): FaqEditavel[] {
  return [
    {
      q: "Por que há um sinal via Pix para reservar o horário?",
      a:
        (depositPolicy && depositPolicy.trim()) ||
        "O sinal reserva sua vaga com exclusividade, evita atrasos causados por faltas e é 100% abatido do valor da consulta no dia.",
    },
    {
      q: "Posso reagendar se tiver algum imprevisto?",
      a: "Sim. Pelo link enviado no momento do agendamento você remarca em 1 clique com até 12 horas de antecedência mantendo o sinal.",
    },
    {
      q: "Vocês emitem nota fiscal para reembolso de convênio?",
      a: "Sim. Emitimos nota fiscal e relatório clínico completo logo após o atendimento para solicitação de reembolso.",
    },
  ];
}

/** Aceita os dois formatos gravados ({q,a} e {question,answer}). */
export function normalizarFaqs(raw: unknown): FaqEditavel[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => {
      const it = (item || {}) as Record<string, unknown>;
      return { q: String(it.q ?? it.question ?? ""), a: String(it.a ?? it.answer ?? "") };
    })
    .filter((f) => f.q.trim() || f.a.trim());
}
