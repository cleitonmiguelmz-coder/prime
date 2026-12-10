// ===== EDITE AQUI: contactos, textos e imagens =====
const services = [
  { t: 'Abertura de empresas', img: '/img/s1.png', s: 'Registo da empresa com o tipo de sociedade e o regime tributário certos para a sua actividade.', l: ['Acompanhamos o processo todo: escolha do tipo de sociedade, estatutos, registo, NUIT e licenças.', 'Depois da abertura, continuamos com a contabilidade e as obrigações fiscais da empresa.'] },
  { t: 'Contabilidade', img: '/img/s2.png', s: 'Contabilidade organizada e de acordo com a legislação moçambicana, em qualquer ponto do país.', l: ['Relatórios mensais pensados para a gestão, para decidir com base em números reais.', 'Contabilistas certificados, a trabalhar no nosso escritório ou integrados na sua equipa.'] },
  { t: 'Auditoria', img: '/img/s3.png', s: 'Revisão dos processos e das contas para detectar desvios e garantir conformidade com a lei.', l: ['Auditorias feitas por profissionais com experiência, com recomendações práticas para corrigir o que for preciso.', 'A informação fica mais fiável para sócios, bancos, investidores e entidades reguladoras.'] },
  { t: 'Fiscalidade', img: '/img/s4.png', s: 'Planeamento, cálculo e pagamento de impostos, e entrega das declarações à Autoridade Tributária.', l: ['Planeamento fiscal para pagar o que é devido, sem multas.', 'Representamos a empresa junto da Autoridade Tributária e entregamos as declarações dentro dos prazos.'] },
  { t: 'Gestão de RH', img: '/img/s5.png', s: 'Folha de salários, contratos e INSS tratados por nós, com os documentos entregues nos prazos.', l: ['Processamento salarial, contratos de trabalho, INSS e cumprimento da Lei do Trabalho.', 'Acompanhamento da equipa para reduzir riscos laborais.'] },
  { t: 'Gestão financeira', img: '/img/s6.png', s: 'Assumimos a gestão financeira do dia-a-dia: fluxo de caixa, pagamentos, cobranças e relatórios.', l: ['Pagamentos e recebimentos dentro do prazo, com controlo de caixa e liquidez.', 'Relatórios claros para acompanhar a saúde financeira do negócio.'] },
  { t: 'Consultoria', img: '/img/s7.png', s: 'Apoio à gestão para empresas de qualquer sector e dimensão, com soluções à medida.', l: ['Diagnóstico, organização de processos e plano de crescimento.', 'Fale connosco e dizemos-lhe por onde começar.'] },
  { t: 'Higiene e Segurança no Trabalho (HST)', img: '/img/s8.png', s: 'Prevenção de acidentes e cumprimento da legislação de segurança e saúde no local de trabalho.', l: ['Avaliação de riscos, plano de prevenção e acompanhamento do cumprimento da legislação laboral.', 'Formação da equipa em segurança e saúde no trabalho.'] },
]

export const C = {
  name: 'Prime Consult & Service LDA',
  address: 'MOZ Tsalala Market, Bairro Tsalala, Matola',
  email: 'contacto@primeconsultmz.com', // TROCAR pelo email real
  phone: '+258 84 781 4516',
  whatsapp: '258847814516', // confirmar: é diferente do telefone acima
  social: {
    facebook: 'https://www.facebook.com/share/1JWyURqkSr/',
    instagram: 'https://www.instagram.com/prime_consultmz/',
    linkedin: '', // sem link ainda: com string vazia o botão não aparece
  },
  hours: [['Segunda - Sexta', '08:00 - 16:00'], ['Sábado - Domingo', 'Fechado'], ['Online (WhatsApp)', 'Diariamente: 08:00 - 20:00']],
  img: { hero: '/img/hero.svg', cta: '/img/cta.png', partner: '/img/partner.png', stats: '/img/stats.png', about1: '/img/about1.png', about2: '/img/about2.png' },
  stats: [[7, 'Pessoas na equipa'], [15, 'Anos de experiência'], [60, 'Clientes']],
  services,
  footerServices: services.map(s => s.t),
  values: [['scale', 'Integridade', 'Assumimos a nossa responsabilidade com honestidade e transparência, mesmo quando a notícia não é a que o cliente esperava.'], ['target', 'Dedicação', 'Actuamos com foco no resultado do cliente: identificamos prioridades e propomos caminhos seguros para crescer.'], ['brief', 'Profissionalismo', 'Entregamos com rigor técnico e prazos cumpridos, para que o cliente se concentre no que faz melhor.']],
  posts: [
    { t: 'Principais termos de contabilidade que os empreendedores precisam saber', d: '26 Out, 2025', img: '/img/b1.png', x: 'Muitos empresários acreditam que podem contratar serviços de contabilidade sem precisarem de entender o básico...' },
    { t: 'Motivos que podem levar o seu pedido de financiamento a ser recusado pelo banco', d: '25 Set, 2025', img: '/img/b2.png', x: 'O crédito é uma ferramenta estratégica importante para quem quer crescer, mas os bancos analisam vários pontos...' },
    { t: 'Contabilidade: o braço direito do empreendedor', d: '25 Set, 2025', img: '/img/b3.png', x: 'O empreendedor pode ter ideias, força de vontade e coragem, mas sem números organizados fica a decidir às cegas...' },
  ],
}
export const wa = (t = 'Olá, gostaria de pedir um orçamento.') => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t)}`