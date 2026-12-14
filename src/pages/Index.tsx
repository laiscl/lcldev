import { useEffect, useState, type FormEvent } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import portrait from '@/assets/lais.jpg';

gsap.registerPlugin(ScrollTrigger);
import { ArrowDownRight, ArrowUpRight, Check, Code2, Layers3, Workflow } from 'lucide-react';
import { copy, email, projects, type Language } from '@/data/portfolio';
import Demos, { DemoPreview, demoIds } from './Demos';
import Livna from './Livna';

const ids = ['projects','about','experience','services','contact'];
const icons = [Code2, Layers3, Workflow];

export default function Index() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => { const update = () => { const next = window.location.hash; setHash(next); if (next.startsWith('#demo-') || next === '#livna') window.scrollTo(0, 0); else requestAnimationFrame(() => document.getElementById(next.slice(1))?.scrollIntoView()); }; window.addEventListener('hashchange', update); return () => window.removeEventListener('hashchange', update); }, []);
  const [language, setLanguage] = useState<Language>('pt');
  const [filter, setFilter] = useState<'all' | 'dashboard' | 'app'>('all');
  const [active, setActive] = useState('');
  const [message, setMessage] = useState('');
  const t = copy[language];
  useEffect(() => { document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'; }, [language]);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-25% 0px -65% 0px' });
    ids.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timeline.from('.hero-content > *', { y: 30, opacity: 0, duration: 0.8, stagger: 0.11 })
        .from('.hero-portrait', { y: 45, rotation: 5, opacity: 0, duration: 1 }, '-=0.65');
      gsap.to('.scroll-progress', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.3 } });
      gsap.to('.marquee-track', { xPercent: -18, ease: 'none', scrollTrigger: { trigger: '.marquee', start: 'top bottom', end: 'bottom top', scrub: 1 } });
      gsap.utils.toArray<HTMLElement>('.project-art').forEach(element => {
        gsap.fromTo(element.querySelector('.art-symbol'), { yPercent: 20, rotation: -8 }, { yPercent: -20, rotation: 8, ease: 'none', scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: 1 } });
      });
      gsap.utils.toArray<HTMLElement>('.reveal, .project-card').forEach(element => {
        gsap.from(element, { y: 32, opacity: 0, duration: 0.75, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 90%', once: true } });
      });
    });
    return () => media.revert();
  }, [filter, language]);
  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = language === 'pt' ? 'Contato pelo portfólio' : 'Portfolio inquiry';
    const body = `${language === 'pt' ? 'Nome' : 'Name'}: ${form.get('name')}\n${language === 'pt' ? 'Contato' : 'Contact'}: ${form.get('contact')}\n\n${form.get('message')}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setMessage(t.copied); } catch { setMessage(t.copyError); }
  }
  const demo = demoIds.find(id => hash === `#demo-${id}`);
  if (demo) return <Demos id={demo} language={language}/>;
  if (hash === '#livna') return <Livna language={language} setLanguage={setLanguage}/>;
  return <>
    <div className="scroll-progress" aria-hidden="true"/><a className="skip" href="#main">{t.skip}</a>
    <header className="header"><div className="header-inner"><a href="#top" className="logo" aria-label={language === 'pt' ? 'Laís Costa — início' : 'Laís Costa — home'}>laís<span>.</span></a><nav aria-label={t.menu}>{ids.map((id,i)=><a key={id} href={'#'+id} aria-current={active === id ? 'location' : undefined}>{t.nav[i]}</a>)}</nav><div className="languages" role="group" aria-label={language === 'pt' ? 'Idioma' : 'Language'}><button aria-pressed={language === 'pt'} onClick={()=>{setLanguage('pt'); setMessage('');}} lang="pt-BR" aria-label="Português">PT</button><span>/</span><button aria-pressed={language === 'en'} onClick={()=>{setLanguage('en'); setMessage('');}} lang="en" aria-label="English">EN</button></div></div></header>
    <main id="main"><section id="top" className="hero wrap"><div className="hero-content"><div className="status"><span />{t.available}</div><p className="eyebrow">{t.eyebrow} / LAÍS COSTA</p><h1>{t.title}</h1><p className="hero-intro">{t.intro}</p><div className="actions"><a className="button primary" href="#projects">{t.work} <ArrowDownRight size={18}/></a><a className="button secondary" href="#contact">{t.talk} <ArrowUpRight size={18}/></a></div></div><figure className="hero-portrait"><img src={portrait} alt={language === 'pt' ? 'Retrato de Laís Costa' : 'Portrait of Laís Costa'} /><figcaption>LAÍS COSTA <span>✳</span> CREATIVE DEVELOPER</figcaption></figure><div className="hero-bottom"><span>REACT / TYPESCRIPT / UI</span><span>SCROLL TO EXPLORE ↓</span></div></section>
    <div className="marquee" aria-hidden="true"><div className="marquee-track">DESIGN & DEVELOPMENT <span>✳</span> IDEAS INTO INTERFACES <span>✳</span> DESIGN & DEVELOPMENT <span>✳</span> IDEAS INTO INTERFACES</div></div><section id="projects" className="section wrap"><div className="section-head reveal"><div><p className="eyebrow">01 / {t.nav[0]}</p><h2>{t.projects}</h2></div><p>{t.projectIntro}</p></div><article className="livna-feature" aria-labelledby="livna-title"><div className="livna-mark" aria-hidden="true"><span>LIVNA / AI</span><strong>livna<span>.</span></strong><span>IA + AUTOMAÇÃO</span></div><div className="livna-content"><p className="eyebrow">{language === 'pt' ? 'MINHA EMPRESA' : 'MY COMPANY'}</p><h3 id="livna-title">Livna<span>.</span>ai</h3><p>{language === 'pt' ? 'Sou fundadora da Livna, uma empresa de tecnologia que usa inteligência artificial e automação para transformar operações comerciais.' : 'I’m the founder of Livna, a technology company using artificial intelligence and automation to transform sales operations.'}</p><p>{language === 'pt' ? 'Entre suas soluções está a Lavinia, atendente de IA para WhatsApp que qualifica leads e apoia vendas. A Livna também trabalha com integrações de CRM, criação de sites e recuperação de carrinhos.' : 'Its solutions include Lavinia, an AI assistant for WhatsApp that qualifies leads and supports sales. Livna also offers CRM integrations, website creation and abandoned-cart recovery.'}</p><div className="actions"><a className="button primary" href="#livna">{language === 'pt' ? 'Conheça a Livna' : 'Explore Livna'} <ArrowUpRight size={18}/></a><a className="button secondary" href="https://livna.ai/" target="_blank" rel="noopener noreferrer">livna.ai <ArrowUpRight size={18}/></a></div></div></article><article className="magazine-feature"><div className="magazine-cover" aria-hidden="true"><span>Featured / Destaque</span><strong>PROJETO<br/>EM DESTAQUE.</strong><span>Projeto real · China Link</span></div><div><p className="eyebrow">{language === 'pt' ? 'PROJETO EM DESTAQUE' : 'FEATURED WORK'}</p><h3>{language === 'pt' ? 'Meu trabalho na capa de uma revista.' : 'My work on a magazine cover.'}</h3><p>{language === 'pt' ? 'Um dos projetos em que trabalhei apareceu ao fundo na capa de uma revista que destacou o CEO da empresa.' : 'One of the projects I worked on appeared in the background of a magazine cover featuring the company’s CEO.'}</p></div></article><div className="concept-intro"><div><p className="eyebrow">{language === 'pt' ? 'LABORATÓRIO CRIATIVO / 03' : 'CREATIVE LAB / 03'}</p><h3>{language === 'pt' ? 'Ideias para explorar.' : 'Ideas to explore.'}</h3></div><p>{language === 'pt' ? 'Demonstrações interativas criadas para mostrar possibilidades de interface, com dados fictícios.' : 'Interactive demos exploring interface possibilities, with fictional data.'}</p></div><div className="concept-grid">{demoIds.map((id,i)=><a className="concept-card" href={`#demo-${id}`} key={id}><DemoPreview id={id}/><div><span className="eyebrow">0{i+1} / {language === 'pt' ? 'DEMONSTRAÇÃO' : 'DEMO'}</span><h3>{id === 'dashboard' ? (language === 'pt' ? 'Painel de resultados' : 'Results dashboard') : id === 'consultorio' ? (language === 'pt' ? 'Consultório Aurora' : 'Aurora Clinic') : 'Livna.ai'}</h3><span>{language === 'pt' ? 'Explorar projeto' : 'Explore project'} ↗</span></div></a>)}</div><div className="real-projects-heading"><p className="eyebrow">{language === 'pt' ? 'EXPERIÊNCIA PROFISSIONAL' : 'PROFESSIONAL EXPERIENCE'}</p><h3>{language === 'pt' ? 'Projetos em que trabalhei.' : 'Projects I worked on.'}</h3></div><div className="filters" aria-label={t.projects}>{(['all','dashboard','app'] as const).map((f,i)=><button key={f} onClick={()=>setFilter(f)} aria-pressed={filter===f}>{[t.all,t.dashboards,t.apps][i]}</button>)}</div><div className="project-grid">{projects.map((p,i)=>({p,i})).filter(({p})=>filter==='all'||p.type===filter).map(({p,i})=><article className="project-card" key={p.name}><div className={'project-art art-'+(i%3)} aria-hidden="true"><span className="art-index">0{i+1} / PROJECT</span><span className="art-symbol">{p.name.slice(0,2).toUpperCase()}</span><span className="art-caption">{p.type === 'dashboard' ? 'DATA / INTERFACE' : 'DIGITAL / PRODUCT'}</span></div><div className="project-info"><div><span className="eyebrow">{p.type === 'dashboard' ? t.dashboards : t.apps}</span><h3>{p.name}</h3><p>{p[language]}</p><details className="project-details"><summary>{t.details} <span aria-hidden="true">↗</span></summary><p>{p.detail[language]}</p></details></div></div></article>)}</div></section>
    <section id="about" className="section border-section"><div className="wrap about-grid reveal"><div className="about-stamp" aria-hidden="true">✳<small>MADE WITH<br/>CURIOSITY</small></div><div><p className="eyebrow">02 / {t.nav[1]}</p><h2>{t.about}</h2></div><div><p className="about-copy">{t.bio}</p><div className="strengths">{t.strengths.map(s=><div key={s}><Check size={16}/>{s}</div>)}</div></div></div></section>
    <section id="experience" className="section wrap"><div className="section-head reveal"><div><p className="eyebrow">03 / {t.nav[2]}</p><h2>{t.experience}</h2></div></div><div className="resume-grid"><div className="timeline">{t.roles.map(([date,role,company,description])=><article className="timeline-item reveal" key={role}><span className="eyebrow">{date}</span><h3>{role}</h3><p className="company">{company}</p><p>{description}</p></article>)}</div><aside className="education reveal"><h3>{t.education}</h3><p>{t.degree}</p><p>{t.cert}</p><p>{t.languages}</p><a className="button secondary cv-link" href={`${import.meta.env.BASE_URL}curriculo-publico.pdf`} download>{language === 'pt' ? 'Baixar currículo (PDF)' : 'Download résumé (PDF)'} ↓</a><h3>{t.stack}</h3><div className="tags">{['React','TypeScript','JavaScript','Tailwind CSS','HTML / CSS','Bootstrap','Git / GitHub','APIs REST','CI/CD','Zapier','Make','Python','SQL'].map(s=><span key={s}>{s}</span>)}</div></aside></div></section>
    <section id="services" className="section border-section"><div className="wrap"><div className="section-head reveal"><div><p className="eyebrow">04 / {t.nav[3]}</p><h2>{t.services}</h2></div><p>{t.servicesIntro}</p></div><div className="services-grid">{t.serviceNames.map((name,i)=>{const Icon=icons[i];return <article className="service-card reveal" key={name}><span className="service-number">0{i+1} /</span><Icon size={30}/><h3>{name}</h3><p>{t.serviceDesc[i]}</p><a href={'mailto:'+email+'?subject='+encodeURIComponent(t.request+' '+name)}>{t.request} ↗</a></article>})}</div></div></section>
    <section id="contact" className="section wrap contact reveal"><p className="eyebrow">05 / {t.nav[4]}</p><h2>{t.contact}</h2><p>{t.contactDesc}</p><form className="contact-form" onSubmit={sendMessage}><label>{language === 'pt' ? 'Nome' : 'Name'}<input name="name" autoComplete="name" required /></label><label>{language === 'pt' ? 'E-mail ou telefone' : 'Email or phone'}<input name="contact" autoComplete="email" required /></label><label>{language === 'pt' ? 'Sua mensagem' : 'Your message'}<textarea name="message" rows={5} required /></label><button className="button primary" type="submit">{language === 'pt' ? 'Abrir mensagem no e-mail' : 'Open message in email'} ↗</button><p>{language === 'pt' ? 'Seu aplicativo de e-mail será aberto para você revisar e enviar.' : 'Your email app will open so you can review and send.'}</p></form><div className="actions"><a className="button primary" href={'mailto:'+email}>{email} <ArrowUpRight size={18}/></a><button className="button secondary" onClick={copyEmail}>{t.copy}</button></div><p role="status" className="copy-status">{message}</p><div className="socials"><a href="https://www.linkedin.com/in/lais-costa/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/laiscl" target="_blank" rel="noreferrer">GitHub ↗</a></div></section></main><footer><div className="wrap footer-inner"><span>© {new Date().getFullYear()} LAÍS COSTA</span><span>{t.footer}</span><a href="#top">↑ TOP</a></div></footer>
  </>;
}
