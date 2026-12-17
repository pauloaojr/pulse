/**
 * Textos editáveis do site da clínica (Estúdio do site → Textos do site).
 *
 * Cada texto tem uma chave fixa, um rótulo para o Estúdio e um texto padrão — o mesmo
 * que o site sempre mostrou. A clínica grava só o que quiser trocar (clinics.site_texts_json);
 * campo vazio = volta ao padrão. As seções podem ser escondidas (clinics.site_sections_json).
 *
 * Nos textos dá para usar {clinica}, {cidade} e {especialidade}.
 */

export interface SiteTextoCtx {
  clinica: string;
  cidade: string;
  especialidade: string;
  /** Clínica cobra sinal Pix para reservar. */
  comSinal: boolean;
  /** Política de sinal escrita na aba Paleta & Pix. */
  politicaSinal: string;
  /** Rótulo do próximo horário livre ("amanhã 09:15"), se houver. */
  proximoHorario: string;
  /** Nomes dos primeiros serviços, para a faixa que corre no topo. */
  servicos: string[];
}

export interface SiteTextoCampo {
  key: string;
  label: string;
  /** Texto longo (caixa de várias linhas). */
  longo?: boolean;
  /** Um item por linha (lista). */
  lista?: boolean;
  /** Dica curta para quem edita. */
  dica?: string;
  padrao: (ctx: SiteTextoCtx) => string;
}

export interface SiteSecao {
  id: string;
  titulo: string;
  /** Pode ser escondida do site. */
  ocultavel: boolean;
  /** Observação mostrada no Estúdio. */
  nota?: string;
  campos: SiteTextoCampo[];
}

const fixo = (s: string) => () => s;

export const SITE_SECOES: SiteSecao[] = [
  {
    id: "menu",
    titulo: "Menu do topo",
    ocultavel: false,
    campos: [
      { key: "menu.cta", label: "Botão do menu", padrao: fixo("Agendar agora") },
      { key: "menu.areas", label: "Link: especialidades", padrao: fixo("Especialidades") },
      { key: "menu.equipe", label: "Link: equipe", padrao: fixo("Equipe") },
      { key: "menu.como", label: "Link: como funciona", padrao: fixo("Como funciona") },
      { key: "menu.depo", label: "Link: depoimentos", padrao: fixo("Avaliações") },
      { key: "menu.faq", label: "Link: perguntas", padrao: fixo("Dúvidas") },
    ],
  },
  {
    id: "topo",
    titulo: "Topo (primeira tela)",
    ocultavel: false,
    nota: "O título e o texto principal ficam na aba Identidade.",
    campos: [
      {
        key: "topo.selo",
        label: "Selo acima do título",
        dica: "Vazio = mostra o próximo horário livre da agenda.",
        padrao: (c) => (c.proximoHorario ? `Agenda aberta · próximo livre ${c.proximoHorario}` : `Agenda aberta em ${c.cidade || "atendimento presencial"}`),
      },
      { key: "topo.cta", label: "Botão principal", padrao: fixo("Agendar com horário garantido") },
      { key: "topo.secundario", label: "Botão secundário", padrao: fixo("Ver valores e especialidades") },
      { key: "topo.card1.rotulo", label: "Cartão sobre a foto: linha de cima", padrao: (c) => (c.comSinal ? "Sem atraso por faltas" : "Horário garantido") },
      { key: "topo.card1.texto", label: "Cartão sobre a foto: destaque", padrao: (c) => (c.comSinal ? "Sinal Pix 100% abatido" : "Pague no dia da consulta") },
    ],
  },
  {
    id: "faixa",
    titulo: "Faixa que corre abaixo do topo",
    ocultavel: true,
    campos: [
      {
        key: "faixa.itens",
        label: "Frases da faixa",
        lista: true,
        dica: "Uma frase por linha.",
        padrao: (c) =>
          Array.from(
            new Set([
              ...c.servicos.slice(0, 5),
              c.cidade || "Atendimento com hora marcada",
              c.comSinal ? "Sinal Pix 100% abatido" : "Confirmação em 1 clique",
              "Pré-triagem digital em 2 min",
              "Nota fiscal para reembolso",
            ]),
          ).join("\n"),
      },
    ],
  },
  {
    id: "areas",
    titulo: "Especialidades e valores",
    ocultavel: true,
    campos: [
      { key: "areas.chip", label: "Etiqueta", padrao: fixo("Especialidades e valores") },
      { key: "areas.titulo", label: "Título", padrao: fixo("Preço, duração e sinal claros antes de marcar") },
      {
        key: "areas.texto",
        label: "Texto",
        longo: true,
        padrao: fixo("Nada de ficar esperando horas no WhatsApp só para descobrir quanto custa a consulta. Escolha o atendimento abaixo e trave seu horário em menos de 1 minuto."),
      },
      {
        key: "areas.nota",
        label: "Nota em destaque",
        longo: true,
        dica: "Vazio = usa a política de sinal da aba Paleta & Pix.",
        padrao: (c) => c.politicaSinal || "O sinal no Pix garante exclusividade na agenda e é 100% abatido no valor total no dia da consulta.",
      },
      { key: "areas.precoRotulo", label: "Cartão: rótulo do preço", padrao: fixo("Consulta") },
      { key: "areas.sinalRotulo", label: "Cartão: rótulo do sinal", padrao: fixo("Sinal Pix (abatido)") },
      { key: "areas.semSinal", label: "Cartão: quando não há sinal", padrao: fixo("Sem sinal") },
      { key: "areas.botao", label: "Cartão: botão", padrao: fixo("Agendar este atendimento") },
    ],
  },
  {
    id: "quem",
    titulo: "Sobre a clínica",
    ocultavel: true,
    campos: [
      { key: "quem.chip", label: "Etiqueta", padrao: fixo("Sobre a clínica") },
      { key: "quem.titulo", label: "Título", padrao: fixo("Quem vai receber você") },
      {
        key: "quem.texto",
        label: "Texto",
        longo: true,
        padrao: (c) => `${c.especialidade} com tempo real para ouvir seu histórico, revisar exames com calma e entregar um plano clínico claro no final da consulta.`,
      },
      { key: "quem.fato1.titulo", label: "Destaque 1: título", padrao: fixo("Pontualidade protegida:") },
      { key: "quem.fato1.texto", label: "Destaque 1: texto", longo: true, padrao: fixo("a reserva com sinal elimina faltas e evita que você espere 1 hora na recepção.") },
      { key: "quem.fato2.titulo", label: "Destaque 2: título", padrao: fixo("Pré-triagem digital em 2 minutos:") },
      { key: "quem.fato2.texto", label: "Destaque 2: texto", longo: true, padrao: fixo("o especialista já lê suas queixas e medicações antes de você entrar na sala.") },
      { key: "quem.fato3.titulo", label: "Destaque 3: título", padrao: fixo("Reagendamento fácil e nota fiscal:") },
      { key: "quem.fato3.texto", label: "Destaque 3: texto", longo: true, padrao: fixo("altere seu horário em 1 clique com 12h de aviso e receba NF para reembolso.") },
    ],
  },
  {
    id: "equipe",
    titulo: "Equipe",
    ocultavel: true,
    campos: [
      { key: "equipe.chip", label: "Etiqueta", padrao: fixo("Corpo clínico") },
      { key: "equipe.titulo", label: "Título", padrao: fixo("Especialistas com agenda aberta nesta unidade") },
      { key: "equipe.botao", label: "Botão da seção", padrao: fixo("Consultar horários da equipe") },
      { key: "equipe.profBotao", label: "Botão de cada profissional", padrao: fixo("Agendar com este especialista") },
    ],
  },
  {
    id: "como",
    titulo: "Passo a passo",
    ocultavel: true,
    campos: [
      { key: "como.chip", label: "Etiqueta", padrao: fixo("Passo a passo") },
      { key: "como.titulo", label: "Título", padrao: fixo("Como funciona da reserva até o consultório") },
      { key: "como.p1.titulo", label: "Passo 1: título", padrao: fixo("Escolha o horário livre agora") },
      {
        key: "como.p1.texto",
        label: "Passo 1: texto",
        longo: true,
        padrao: fixo("Você vê a agenda real da equipe 24 horas por dia — inclusive à noite ou no domingo — sem esperar resposta da recepção."),
      },
      { key: "como.p2.titulo", label: "Passo 2: título", padrao: fixo("Confirme com sinal Pix abatido") },
      {
        key: "como.p2.texto",
        label: "Passo 2: texto",
        longo: true,
        padrao: fixo("O QR Code Pix trava sua vaga imediatamente. O valor pago é descontado integralmente da sua consulta no dia do atendimento."),
      },
      { key: "como.p3.titulo", label: "Passo 3: título", padrao: fixo("Pré-triagem rápida e consulta no horário") },
      {
        key: "como.p3.texto",
        label: "Passo 3: texto",
        longo: true,
        padrao: fixo("Você responde sua ficha em 2 minutos no celular e entra no consultório com o especialista já por dentro da sua história."),
      },
    ],
  },
  { id: "fotos", titulo: "Mosaico de fotos", ocultavel: true, nota: "As fotos ficam na aba Fotos.", campos: [] },
  {
    id: "depo",
    titulo: "Depoimentos",
    ocultavel: true,
    nota: "Os depoimentos em si ficam na aba Depoimentos. A seção só aparece com pelo menos um cadastrado.",
    campos: [
      { key: "depo.chip", label: "Etiqueta", padrao: fixo("Avaliações no Google") },
      { key: "depo.titulo", label: "Título", padrao: fixo("Quem já passou por aqui conta como foi") },
      { key: "depo.rotulo", label: "Rótulo abaixo do nome", dica: "Quando o depoimento não tem um próprio.", padrao: fixo("Paciente · Google") },
    ],
  },
  {
    id: "faq",
    titulo: "Perguntas frequentes",
    ocultavel: false,
    nota: "As perguntas ficam na aba FAQs; sem nenhuma, a seção some.",
    campos: [
      { key: "faq.chip", label: "Etiqueta", padrao: fixo("Dúvidas") },
      { key: "faq.titulo", label: "Título", padrao: fixo("Perguntas frequentes") },
      { key: "faq.cartao", label: "Texto do cartão", longo: true, padrao: fixo("Ficou alguma dúvida sobre convênio, preparo ou horários?") },
      { key: "faq.botao", label: "Botão do cartão", padrao: fixo("Falar no WhatsApp") },
    ],
  },
  {
    id: "contato",
    titulo: "Chamada final e contato",
    ocultavel: false,
    campos: [
      { key: "contato.chip", label: "Etiqueta", padrao: fixo("Agenda aberta 24h") },
      { key: "contato.titulo", label: "Título", longo: true, padrao: fixo("Reserve seu horário agora, sem esperar resposta no WhatsApp") },
      {
        key: "contato.texto",
        label: "Texto",
        longo: true,
        padrao: fixo("Escolha o melhor dia, garanta sua vaga com sinal Pix abatido na consulta e receba confirmação imediata."),
      },
      { key: "contato.cta", label: "Botão principal", padrao: fixo("Agendar consulta agora") },
      { key: "contato.whats", label: "Botão do WhatsApp", padrao: fixo("Tirar dúvida no WhatsApp") },
      { key: "contato.rotTelefone", label: "Rótulo: telefone", padrao: fixo("Telefone & WhatsApp") },
      { key: "contato.rotEndereco", label: "Rótulo: endereço", padrao: fixo("Endereço") },
      { key: "contato.rotHorario", label: "Rótulo: horário", padrao: fixo("Horário de atendimento") },
      {
        key: "contato.horarioPadrao",
        label: "Horário (se não houver horário cadastrado)",
        padrao: fixo("Segunda a sexta, 8h às 19h · Sábado, 8h às 13h"),
      },
      {
        key: "contato.whatsMensagem",
        label: "Mensagem que já vem escrita no WhatsApp",
        longo: true,
        padrao: (c) => `Olá! Vi o site da ${c.clinica} e gostaria de tirar uma dúvida antes de agendar.`,
      },
    ],
  },
  {
    id: "rodape",
    titulo: "Rodapé e celular",
    ocultavel: false,
    campos: [
      { key: "rodape.barraCta", label: "Botão fixo no celular", padrao: fixo("Agendar consulta") },
      { key: "rodape.painel", label: "Link para o painel", padrao: fixo("Painel da clínica") },
    ],
  },
];

/** Seções que aceitam ligar/desligar (id → mostrar?). */
export type SiteSecoesVisiveis = Record<string, boolean>;

export const SITE_TEXTO_CAMPOS: Record<string, SiteTextoCampo> = Object.fromEntries(
  SITE_SECOES.flatMap((s) => s.campos.map((c) => [c.key, c])),
);

function interpolar(texto: string, ctx: SiteTextoCtx): string {
  return texto
    .replace(/\{clinica\}/g, ctx.clinica)
    .replace(/\{cidade\}/g, ctx.cidade)
    .replace(/\{especialidade\}/g, ctx.especialidade);
}

/** Texto que o site mostra: o da clínica, se houver; senão o padrão. */
export function criarTextoSite(salvos: Record<string, unknown> | null | undefined, ctx: SiteTextoCtx) {
  const mapa = salvos && typeof salvos === "object" ? salvos : {};
  return (key: string): string => {
    const proprio = mapa[key];
    if (typeof proprio === "string" && proprio.trim()) return interpolar(proprio.trim(), ctx);
    const campo = SITE_TEXTO_CAMPOS[key];
    return campo ? campo.padrao(ctx) : "";
  };
}

/** Seção aparece no site? (padrão: sim) */
export function secaoVisivel(secoes: Record<string, unknown> | null | undefined, id: string): boolean {
  if (!secoes || typeof secoes !== "object") return true;
  return (secoes as Record<string, unknown>)[id] !== false;
}

/** Lista (um item por linha), sem linhas vazias. */
export function linhas(texto: string): string[] {
  return texto
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}
