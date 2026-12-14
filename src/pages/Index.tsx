import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, Code2, Layers3, Workflow } from 'lucide-react';
import { copy, email, projects, type Language } from '@/data/portfolio';
import { Link } from 'react-router-dom';

const ids = ['projects','about','experience','services','contact'];
const icons = [Code2, Layers3, Workflow];

export default function Index() {
  const [language, setLanguage] = useState<Language>('pt');
  const [filter, setFilter] = useState<'all' | 'dashboard' | 'app'>('all');
  const [active, setActive] = useState('');
  const [message, setMessage] = useState('');
  const t = copy[language];
  useEffect(() => { document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'; document.title = language === 'pt' ? 'Laís Costa — Desenvolvedora Front-End' : 'Laís Costa — Front-End Developer'; }, [language]);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-25% 0px -65% 0px' });
    ids.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => { el.classList.add('observed'); observer.observe(el); });
    return () => observer.disconnect();
  }, [filter, language]);
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setMessage(t.copied); } catch { setMessage(t.copyError); }
  }
  function scrollToSection(event: MouseEvent<HTMLAnchorElement>) {
    const id = event.currentTarget.getAttribute('href')?.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (target) { event.preventDefault(); target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); }
  }
  return <>
    <a className="skip" href="#main" onClick={scrollToSection}>{t.skip}</a>
    <header className="header"><div className="header-inner"><a href="#top" onClick={scrollToSection} className="logo" aria-label={language === 'pt' ? 'Laís Costa — início' : 'Laís Costa — home'}>laís<span>.</span></a><nav aria-label={t.menu}>{ids.map((id,i)=><a key={id} href={'#'+id} onClick={scrollToSection} aria-current={active === id ? 'location' : undefined}>{t.nav[i]}</a>)}</nav><div className="languages" role="group" aria-label={language === 'pt' ? 'Idioma' : 'Language'}><button aria-pressed={language === 'pt'} onClick={()=>{setLanguage('pt'); setMessage('');}} lang="pt-BR" aria-label="Português">PT</button><span>/</span><button aria-pressed={language === 'en'} onClick={()=>{setLanguage('en'); setMessage('');}} lang="en" aria-label="English">EN</button></div></div></header>
    <main id="main"><section id="top" className="hero wrap"><div className="hero-content"><div className="status"><span />{t.available}</div><p className="eyebrow">{t.eyebrow} / LAÍS COSTA</p><h1>{t.title}</h1><p className="hero-intro">{t.intro}</p><div className="actions"><a className="button primary" href="#projects" onClick={scrollToSection}>{t.work} <ArrowDownRight size={18}/></a><a className="button secondary" href="#contact" onClick={scrollToSection}>{t.talk} <ArrowUpRight size={18}/></a></div></div><div className="hero-mark" aria-hidden="true"><span>LC</span><small>FRONT-END<br/>{language === 'pt' ? 'DESENVOLVEDORA' : 'DEVELOPER'} ©</small></div><div className="hero-bottom"><span>REACT / TYPESCRIPT / UI</span><span>{language === 'pt' ? 'ROLE PARA EXPLORAR ↓' : 'SCROLL TO EXPLORE ↓'}</span></div></section>
    <section className="livna-home"><div className="wrap livna-home-inner"><div className="livna-home-mark" aria-hidden="true">livna<span>.</span><small>{language === 'pt' ? 'IA + AUTOMAÇÃO' : 'AI + AUTOMATION'}</small></div><div><p className="eyebrow">{language === 'pt' ? 'MINHA EMPRESA' : 'MY COMPANY'}</p><h2>Livna<span>.</span>ai</h2><p>{language === 'pt' ? 'Sou fundadora da Livna, uma empresa de tecnologia focada em IA e automação para operações comerciais. Conheça também a Lavinia, atendente de IA para WhatsApp que qualifica leads e auxilia vendas.' : 'I’m the founder of Livna, a technology company focused on AI and automation for sales operations. Meet Lavinia, an AI assistant for WhatsApp that qualifies leads and supports sales.'}</p><p>{language === 'pt' ? 'As soluções incluem integração com CRM, criação de sites e recuperação de carrinhos.' : 'Solutions include CRM integration, website creation and cart recovery.'}</p><Link className="button primary" to="/livna">{language === 'pt' ? 'Conheça a Livna' : 'Explore Livna'} <ArrowUpRight size={18}/></Link></div></div></section>
    <section id="projects" className="section wrap"><div className="section-head reveal"><div><p className="eyebrow">01 / {t.nav[0]}</p><h2>{t.projects}</h2></div><p>{t.projectIntro}</p></div><div className="filters" aria-label={t.projects}>{(['all','dashboard','app'] as const).map((f,i)=><button key={f} onClick={()=>setFilter(f)} aria-pressed={filter===f}>{[t.all,t.dashboards,t.apps][i]}</button>)}</div><div className="project-grid">{projects.map((p,i)=>({p,i})).filter(({p})=>filter==='all'||p.type===filter).map(({p,i})=><article className="project-card" key={p.name}><div className={'project-art art-'+(i%3)} aria-hidden="true"><span className="art-index">0{i+1} / {language === 'pt' ? 'PROJETO' : 'PROJECT'}</span><span className="art-symbol">{p.name.slice(0,2).toUpperCase()}</span></div><div className="project-info"><div><span className="eyebrow">{p.type === 'dashboard' ? t.dashboards : t.apps}</span><h3>{p.name}</h3><p>{p[language]}</p></div></div></article>)}</div></section>
    <section id="about" className="section border-section"><div className="wrap about-grid reveal"><div><p className="eyebrow">02 / {t.nav[1]}</p><h2>{t.about}</h2></div><div><p className="about-copy">{t.bio}</p><div className="strengths">{t.strengths.map(s=><div key={s}><Check size={16}/>{s}</div>)}</div></div></div></section>
    <section id="experience" className="section wrap"><div className="section-head reveal"><div><p className="eyebrow">03 / {t.nav[2]}</p><h2>{t.experience}</h2></div></div><div className="resume-grid"><div className="timeline">{t.roles.map(([date,role,company,description])=><article className="timeline-item reveal" key={role}><span className="eyebrow">{date}</span><h3>{role}</h3><p className="company">{company}</p><p>{description}</p></article>)}</div><aside className="education reveal"><h3>{t.education}</h3><p>{t.degree}</p><p>{t.cert}</p><p>{t.languages}</p><h3>{t.stack}</h3><div className="tags">{['React','TypeScript','JavaScript','Tailwind CSS','HTML / CSS','Bootstrap','Git / GitHub','Python','SQL'].map(s=><span key={s}>{s}</span>)}</div></aside></div></section>
    <section id="services" className="section border-section"><div className="wrap"><div className="section-head reveal"><div><p className="eyebrow">04 / {t.nav[3]}</p><h2>{t.services}</h2></div><p>{t.servicesIntro}</p></div><div className="services-grid">{t.serviceNames.map((name,i)=>{const Icon=icons[i];return <article className="service-card reveal" key={name}><Icon size={25}/><h3>{name}</h3><p>{t.serviceDesc[i]}</p><a href={'mailto:'+email+'?subject='+encodeURIComponent(t.request+' '+name)}>{t.request} ↗</a></article>})}</div></div></section>
    <section id="contact" className="section wrap contact reveal"><p className="eyebrow">05 / {t.nav[4]}</p><h2>{t.contact}</h2><p>{t.contactDesc}</p><div className="actions"><a className="button primary" href={'mailto:'+email}>{email} <ArrowUpRight size={18}/></a><button className="button secondary" onClick={copyEmail}>{t.copy}</button></div><p role="status" className="copy-status">{message}</p><div className="socials"><a href="https://www.linkedin.com/in/lais-costa/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/laiscl" target="_blank" rel="noreferrer">GitHub ↗</a></div></section></main><footer><div className="wrap footer-inner"><span>© {new Date().getFullYear()} LAÍS COSTA</span><span>{t.footer}</span><a href="#top" onClick={scrollToSection}>{language === 'pt' ? '↑ TOPO' : '↑ TOP'}</a></div></footer>
  </>;
}
