import {useState} from 'react'
import {Link} from 'react-router-dom'
import {C, wa} from './content.js'
import {Icon, Typed, Count, Banner} from './ui.jsx'
const d = i => ({'--d': i * 0.09 + 's'})

const ServiceCard = ({s, i, long}) => {
  const [open, setOpen] = useState(false)
  return (
    <article className={'card rv' + (open ? ' open' : '')} style={d(i % 3)}>
      <div className="ph"><img src={s.img} alt={s.t} loading="lazy"/></div>
      <div className="cb"><h3>{s.t}</h3>{long ? s.l.map(p => <p key={p}>{p}</p>) : <p>{s.s}</p>}
        {!long && <Link className="more" to="/servicos">Saber mais <Icon n="arrow" s={16}/></Link>}
        {long && <button type="button" className="more tgl" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Ver menos' : 'Ver mais'}</button>}</div>
    </article>)
}

const Band = ({children}) => (
  <section className="ovl band"><img className="bg" src={C.img.cta} alt=""/><div className="wrap rv">{children}</div></section>)

// Vídeo de fundo; com poupança de dados ou movimento reduzido mostra só a imagem
const HeroBg = () => {
  const [still] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData === true)
  if (still) return <img className="bg" src={C.img.hero} alt=""/>
  return (
    <video className="bg" autoPlay muted loop playsInline preload="metadata" poster={C.img.hero} aria-hidden="true">
      <source src="/video/hero.webm" type="video/webm"/>
      <source src="/video/hero.mp4" type="video/mp4"/>
    </video>)
}

export function Home() {
  return (<>
    <section className="ovl hero"><HeroBg/>
      <div className="wrap hero-in">
        <p className="kick">Especialistas em contabilidade e auditoria em Moçambique</p>
        <h1>A Prime é <Typed words={['segurança', 'clareza', 'crescimento']}/> para o seu negócio</h1>
        <p className="lead">Foque-se em fazer o negócio crescer. Nós tratamos da contabilidade e dos impostos.</p>
        <div className="cta"><a className="btn gold" href={wa()} target="_blank" rel="noreferrer">Pedir orçamento</a><Link className="btn line" to="/servicos">Ver serviços</Link></div>
      </div></section>
    <section className="sec"><div className="wrap"><h2 className="st rv">Os nossos serviços</h2>
      <div className="grid svc">{C.services.map((s, i) => <ServiceCard key={s.t} s={s} i={i}/>)}</div></div></section>
    <Band><h2>Já teve a sensação de que o seu contabilista está a fazer-lhe um favor?</h2>
      <p>Na Prime Consult não passará por isso. Terá um parceiro que vai além das suas expectativas, com máxima eficiência, honestidade e comunicação clara e precisa.</p>
      <a className="btn white" href={wa()} target="_blank" rel="noreferrer">Pedir orçamento</a></Band>
    <section className="sec"><div className="wrap split">
      <div className="frame rv"><img src={C.img.partner} alt="Reunião de trabalho num escritório" loading="lazy"/></div>
      <div className="rv" style={d(1)}><h2>Está pronto para ter a melhor parceria para o seu negócio?</h2><i className="bar"/>
        <p>Unimos a veterania dos nossos mentores, com mais de 15 anos de experiência no mercado moçambicano, à energia de uma equipa jovem e motivada. Actuamos em diversas áreas de apoio à gestão, com soluções estratégicas para empresas de todos os sectores e dimensões.</p>
        <ul className="ticks"><li>Superamos desafios e optimizamos processos para impulsionar o crescimento dos clientes.</li><li>Garantimos total conformidade fiscal e contabilística, evitando riscos e multas desnecessárias.</li><li>Mais do que executar tarefas, somos parceiros estratégicos: damos informação precisa para decisões seguras.</li></ul>
        <p><b>Connosco, o seu negócio está em boas mãos.</b></p></div></div></section>
    <section className="ovl band stat"><img className="bg" src={C.img.stats} alt=""/><div className="wrap">
      <h2 className="rv">Não se acomode com o que lhe incomoda</h2>
      <a className="btn white rv" href={wa('Olá, quero migrar a minha contabilidade para a Prime Consult.')} target="_blank" rel="noreferrer">Migre agora para a Prime</a>
      <div className="stats">{C.stats.map(([n, l]) => <div key={l}><strong><Count to={n}/></strong><span>{l}</span></div>)}</div></div></section>
    <section className="sec"><div className="wrap"><h2 className="st rv">Os nossos valores</h2>
      <div className="grid vals">{C.values.map(([ic, t, x], i) => <div className="val rv" style={d(i)} key={t}><span className="ic"><Icon n={ic} s={30}/></span><h3>{t}</h3><p>{x}</p></div>)}</div></div></section>
  </>)
}

export function About() {
  return (<><Banner title="Quem somos" crumb="Sobre"/>
    <section className="sec"><div className="wrap split top">
      <div className="rv"><h2>Prime Consult & Service: excelência em contabilidade e gestão empresarial</h2><i className="bar"/>
        <p>A nossa missão é oferecer soluções estratégicas de apoio à gestão para empresas de todos os segmentos e dimensões. O compromisso vai além da contabilidade tradicional: ajudamos empresas a tomar decisões bem informadas, a crescer de forma sustentável e a optimizar os seus processos financeiros e fiscais.</p>
        <h3>Mais do que um escritório de contabilidade, um parceiro estratégico</h3>
        <p>Acreditamos que a contabilidade é uma ferramenta essencial para o sucesso empresarial. Por isso, além do processamento de dados contabilísticos e fiscais, damos aconselhamento especializado e implementamos tecnologias que simplificam a gestão dos nossos clientes.</p>
        <p>Com atendimento personalizado, mantemos relatórios periódicos que permitem antecipar desafios e dar uma visão clara da saúde financeira do negócio. Essa abordagem proactiva e transparente é o que nos diferencia no mercado.</p>
        <h3>Os nossos compromissos</h3>
        <ul className="ticks"><li>Atendimento próximo e transparente</li><li>Soluções contabilísticas e fiscais adaptadas a cada cliente</li><li>Ferramentas tecnológicas para optimizar a gestão financeira</li><li>Relatórios periódicos para melhor tomada de decisão</li></ul>
        <p>Se procura um parceiro confiável para gerir a contabilidade e a fiscalidade do seu negócio, a Prime Consult está aqui para ajudar. <Link className="more" to="/quero-ser-cliente">Fale connosco <Icon n="arrow" s={16}/></Link></p></div>
      <div className="stack rv" style={d(1)}><img src={C.img.about1} alt="Reunião de trabalho" loading="lazy"/><img src={C.img.about2} alt="Contabilidade para micro, pequenas e médias empresas" loading="lazy"/></div></div></section>
    <Band><h2>Procura um escritório de contabilidade confiável em Moçambique?</h2>
      <p>Somos especialistas em registo de empresas, contabilidade, auditoria, impostos, gestão de recursos humanos e consultoria. Agilidade e transparência no atendimento, equipa especializada na legislação moçambicana e soluções para micro, pequenas e médias empresas.</p>
      <Link className="btn white" to="/quero-ser-cliente">Quero ser cliente</Link></Band></>)
}

export const Services = () => (<><Banner title="O que fazemos" crumb="Serviços"/>
  <section className="sec"><div className="wrap"><div className="grid svl">{C.services.map((s, i) => <ServiceCard key={s.t} s={s} i={i} long/>)}</div></div></section></>)

export const Blog = () => (<><Banner title="Blog" crumb="Artigos"/>
  <section className="sec"><div className="wrap grid">{C.posts.map((p, i) => (
    <article className="card rv" style={d(i)} key={p.t}><div className="ph"><img src={p.img} alt="" loading="lazy"/></div>
      <div className="cb"><h3>{p.t}</h3><p className="mut">{p.x}</p><small>{p.d}</small>{p.href && <a className="more" href={p.href}>Ler mais <Icon n="arrow" s={16}/></a>}</div></article>))}</div></section></>)

const loc = ['Maputo Cidade', 'Maputo Província', 'Gaza', 'Inhambane', 'Sofala', 'Manica', 'Tete', 'Zambézia', 'Nampula', 'Cabo Delgado', 'Niassa']
const act = ['Comércio', 'Serviços', 'Indústria', 'Construção', 'Agricultura', 'Turismo e hotelaria', 'Transportes', 'ONG / Associação', 'Outra']
// Se o Google não fixar o pin no edifício, troca por coordenadas: '-25.xxxxx,32.xxxxx'
const MAP_Q = 'MOZ TSALALA MARKET, Bairro Tsalala, Matola, Maputo, Moçambique'
export function Contact() {
  const [f, setF] = useState({}), [sent, setSent] = useState(false)
  const on = e => setF({...f, [e.target.name]: e.target.value})
  const go = e => {
    e.preventDefault()
    const m = `Olá, sou ${f.nome}. Telefone: ${f.tel}. E-mail: ${f.email}. Localização: ${f.loc}. Actividade: ${f.act}. Serviço pretendido: ${f.srv}.${f.msg ? ' Mensagem: ' + f.msg : ''}`
    window.open(wa(m), '_blank'); setSent(true)
  }
  return (<><Banner title="Quero ser cliente" crumb="Contacto"/>
    <iframe className="map" title="Localização da Prime Consult & Service" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
      src={`https://www.google.com/maps?q=${encodeURIComponent(MAP_Q)}&z=17&output=embed`}/>
    <section className="sec"><div className="wrap cgrid">
      <div className="info rv"><p><Icon n="mail" s={26}/>{C.email}</p><p><Icon n="phone" s={26}/>{C.phone}</p><p><Icon n="pin" s={26}/>{C.address}</p></div>
      <form className="form rv" onSubmit={go} style={d(1)}><h2>Fale connosco</h2>
        <div className="fgrid">
          <input name="nome" required placeholder="Nome" onChange={on}/><input name="email" type="email" required placeholder="E-mail" onChange={on}/>
          <input name="tel" required placeholder="Telefone" onChange={on}/>
          <select name="loc" required defaultValue="" onChange={on}><option value="" disabled>Localização</option>{loc.map(o => <option key={o}>{o}</option>)}</select>
          <select name="act" required defaultValue="" onChange={on}><option value="" disabled>Actividade principal</option>{act.map(o => <option key={o}>{o}</option>)}</select>
          <select name="srv" required defaultValue="" onChange={on}><option value="" disabled>Serviço pretendido</option>{C.services.map(s => <option key={s.t}>{s.t}</option>)}</select>
          <textarea name="msg" rows="5" placeholder="Mensagem" onChange={on}/></div>
        <button className="btn gold full">Enviar pelo WhatsApp</button>
        {sent && <p className="ok">Abrimos o WhatsApp com os seus dados. Basta enviar a mensagem.</p>}</form></div></section></>)
}