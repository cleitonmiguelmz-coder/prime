import {useEffect, useState} from 'react'
import {Routes, Route, NavLink, Link, useLocation} from 'react-router-dom'
import {C, wa} from './content.js'
import {Icon} from './ui.jsx'
import {Home, About, Services, Blog, Contact} from './pages.jsx'
const nav = [['/', 'Home'], ['/quem-somos', 'Quem somos'], ['/servicos', 'Serviços'], ['/blog', 'Blog'], ['/quero-ser-cliente', 'Quero ser cliente']]
// Redes sociais: sem link em C.social, o botão não aparece
const socials = [['f', 'Facebook', C.social.facebook], ['ig', 'Instagram', C.social.instagram], ['in', 'LinkedIn', C.social.linkedin]].filter(([, , u]) => u)

export default function App() {
  const {pathname} = useLocation()
  const [open, setOpen] = useState(false), [sc, setSc] = useState(false), [sub, setSub] = useState(false)
  useEffect(() => {
    window.scrollTo(0, 0); setOpen(false)
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target) } }), {threshold: .12})
    document.querySelectorAll('.rv').forEach(e => io.observe(e))
    return () => io.disconnect()
  }, [pathname])
  useEffect(() => { const f = () => setSc(window.scrollY > 40); f(); window.addEventListener('scroll', f, {passive: true}); return () => window.removeEventListener('scroll', f) }, [])
  // A newsletter não tem serviço de email: o pedido segue pelo WhatsApp, como no formulário de contacto
  const subscribe = e => {
    e.preventDefault()
    const {nome, email} = Object.fromEntries(new FormData(e.target))
    window.open(wa(`Olá, quero subscrever a newsletter da Prime Consult. Nome: ${nome}. E-mail: ${email}.`), '_blank')
    setSub(true)
  }
  return (<>
    <div className="topbar"><div className="wrap">
      <div className="tb-l"><span><Icon n="pin" s={16}/>{C.address}</span><span className="hide-s"><Icon n="mail" s={16}/>{C.email}</span></div>
      <a className="phone" href={`tel:${C.phone.replace(/\s/g, '')}`}><Icon n="phone" s={16}/>{C.phone}</a>
    </div></div>
    <header className={'hd' + (sc ? ' sc' : '')}><div className="wrap">
      <Link to="/" aria-label="Início"><img className="logo" src="/logo.png" alt={C.name}/></Link>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i/><i/><i/></button>
      <nav className={open ? 'open' : ''}>{nav.map(([to, l]) => <NavLink key={to} to={to} end={to === '/'}>{l}</NavLink>)}</nav>
    </div></header>
    <main><Routes>
      <Route path="/" element={<Home/>}/><Route path="/quem-somos" element={<About/>}/><Route path="/servicos" element={<Services/>}/>
      <Route path="/blog" element={<Blog/>}/><Route path="/quero-ser-cliente" element={<Contact/>}/><Route path="*" element={<Home/>}/>
    </Routes></main>
    <footer className="ft"><div className="wrap fg">
      <div><h4>Newsletter</h4>
        {sub ? <p className="ok">Abrimos o WhatsApp com os seus dados. Basta enviar a mensagem.</p> : <form onSubmit={subscribe} className="nl">
          <input required name="nome" placeholder="Nome" aria-label="Nome"/><input required name="email" type="email" placeholder="E-mail" aria-label="E-mail"/><button className="btn gold sm">Subscrever</button></form>}
      </div>
      <div><h4>Atendimento</h4>{C.hours.map(([a, b]) => <p key={a}><b>{a}:</b><br/>{b}</p>)}</div>
      <div><h4>Serviços</h4><ul>{C.footerServices.map(s => <li key={s}><Link to="/servicos"><Icon n="check" s={14}/>{s}</Link></li>)}</ul></div>
      <div><h4>Contactos</h4>
        <p className="ci"><Icon n="phone" s={18}/>{C.phone}</p><p className="ci"><Icon n="mail" s={18}/>{C.email}</p><p className="ci"><Icon n="pin" s={18}/>{C.address}</p></div>
    </div>
    <div className="fb"><div className="wrap"><span>© {new Date().getFullYear()} {C.name}</span>
      <span className="soc">{socials.map(([t, n, u]) => <a key={n} href={u} target="_blank" rel="noopener noreferrer" aria-label={n}>{t}</a>)}</span></div></div></footer>
    <a className="wa" href={wa()} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp"><Icon n="wa" s={30}/></a>
  </>)
}