export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "Como funciona o Evoplayer e para que serve o código 98653?",
    a: "O Evoplayer é um player moderno voltado para streaming IPTV em alta definição. Com o código 98653, você localiza e carrega a configuração do serviço rapidamente em Smart TVs, TV Box, Fire TV Stick e smartphones, recebendo suporte guiado pelo WhatsApp para deixar tudo pronto em poucos minutos.",
  },
  {
    q: "O Evoplayer trava durante jogos de futebol ou horários de pico?",
    a: "Não. A lista configurada para o Evoplayer opera com compressão H265 (HEVC) e rotas de CDN otimizadas no Brasil, entregando troca rápida de canais e estabilidade real mesmo em clássicos do Brasileirão, Champions League e finais esportivas.",
  },
  {
    q: "Em quais dispositivos posso usar o Evoplayer?",
    a: "O Evoplayer funciona em Smart TVs Samsung (Tizen), LG (webOS), Android TV, Google TV, TV Box Android, Amazon Fire TV Stick, celulares Android, iPhone/iPad, computadores e receptores MAG, com suporte completo a M3U, HLS, MPEGTS e RTMP.",
  },
  {
    q: "Posso solicitar um teste grátis do Evoplayer antes de assinar?",
    a: "Sim. Liberamos teste grátis pelo WhatsApp sem pedir cartão de crédito. Você avalia os mais de 35.000 canais ao vivo, filmes, séries em 4K e a fluidez do player na sua própria internet antes de escolher um plano.",
  },
  {
    q: "Quais são os planos e formas de pagamento disponíveis?",
    a: "Você pode escolher entre Mensal (R$35), Trimestral (R$90), Semestral (R$170) ou Anual (R$280). O pagamento é feito de forma segura por Pix, cartão ou boleto no link oficial, com liberação rápida acompanhada pela nossa equipe.",
  },
  {
    q: "O atendimento ajuda na instalação passo a passo?",
    a: "Sim. Nosso suporte é 100% humano e funciona 7 dias por semana pelo WhatsApp. Ajudamos desde o download do Evoplayer e inserção do código 98653 até ajustes de áudio, legendas e organização de favoritos.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "Qual velocidade de internet é recomendada para rodar 4K no Evoplayer?",
    a: "Com o codec H265, conexões estáveis a partir de 15 Mbps já executam Full HD sem engasgos, e planos de 25 a 30 Mbps garantem streaming em 4K Ultra HD com sobra. Sempre que possível, priorize cabo Ethernet ou Wi-Fi 5 GHz.",
  },
  {
    q: "O catálogo de filmes e séries é atualizado com frequência?",
    a: "Sim. O acervo VOD recebe atualizações diárias com lançamentos de cinema, temporadas completas de séries, animações infantis e opções dubladas ou legendadas organizadas por gênero.",
  },
  {
    q: "Os canais adultos (+18) possuem proteção por senha?",
    a: "Sim. A categoria Adulto (+18) é opcional e pode ser bloqueada com PIN parental dentro do próprio aplicativo Evoplayer, mantendo a navegação segura para toda a família.",
  },
  {
    q: "Como funciona a renovação do plano quando o período termina?",
    a: "Não existe cobrança automática surpresa. Quando seu ciclo estiver próximo do vencimento, basta chamar no WhatsApp para renovar o mesmo acesso, mantendo favoritos, categorias ocultas e histórico intactos.",
  },
];
