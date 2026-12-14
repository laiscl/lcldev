import { useEffect, type MouseEvent } from 'react';
import { ArrowLeft, ArrowUpRight, MessageCircle, Workflow, ShoppingCart, PanelsTopLeft } from 'lucide-react';
import { email, type Language } from '@/data/portfolio';

const content = {
  pt: {
    back: 'Voltar ao portfólio', nav: ['Sobre', 'Soluções', 'Contato'], label: 'TECNOLOGIA PARA OPERAÇÕES COMERCIAIS',
    title: 'Mais clareza para vender. Mais tempo para crescer.',
    intro: 'A Livna é uma empresa de tecnologia fundada por Laís Costa, focada em inteligência artificial e automação para operações comerciais.',
    about: 'Tecnologia que acompanha o ritmo do seu negócio',
    aboutText: 'A Livna conecta atendimento, vendas e processos com soluções práticas de inteligência artificial e automação.',
    solutions: 'Soluções', solutionsIntro: 'Ferramentas e serviços para apoiar cada etapa da operação comercial.',
    names: ['Lavinia', 'Integração com CRM', 'Criação de sites', 'Recuperação de carrinhos'],
    desc: ['Atendente de IA para WhatsApp que qualifica leads e auxilia vendas.', 'Conecte seus processos comerciais ao CRM.', 'Sites para apresentar sua empresa e soluções.', 'Ações para recuperar carrinhos e apoiar a conversão.'],
    contact: 'Vamos conversar?', contactText: 'Fale com a Livna sobre sua operação comercial.', email: 'Enviar e-mail', footer: 'Livna · Tecnologia, IA e automação.'
  },
  en: {
    back: 'Back to portfolio', nav: ['About', 'Solutions', 'Contact'], label: 'TECHNOLOGY FOR SALES OPERATIONS',
    title: 'More clarity to sell. More time to grow.',
    intro: 'Livna is a technology company founded by Laís Costa, focused on artificial intelligence and automation for sales operations.',
    about: 'Technology that keeps up with your business',
    aboutText: 'Livna connects customer service, sales and processes with practical artificial intelligence and automation solutions.',
    solutions: 'Solutions', solutionsIntro: 'Tools and services to support every stage of your sales operation.',
    names: ['Lavinia', 'CRM integration', 'Website creation', 'Cart recovery'],
    desc: ['An AI assistant for WhatsApp that qualifies leads and supports sales.', 'Connect your sales processes to your CRM.', 'Websites to present your company and solutions.', 'Actions to recover carts and support conversion.'],
    contact: 'Let’s talk', contactText: 'Talk to Livna about your sales operation.', email: 'Send an email', footer: 'Livna · Technology, AI and automation.'
  }
} as const;

const icons = [MessageCircle, Workflow, PanelsTopLeft, ShoppingCart];

export default function Livna({ language, setLanguage }: { language: Language, setLanguage: (language: Language) => void }) {
  const t = content[language];
  function scrollToSection(event: MouseEvent<HTMLAnchorElement>) {
    const id = event.currentTarget.getAttribute('href')?.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (target) { event.preventDefault(); target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); }
  }
  useEffect(() => { document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'; document.title = 'Livna — IA e automação para operações comerciais'; }, [language]);
  return <div className="livna-page">
    <a className="skip" href="#livna-main" onClick={scrollToSection}>{language === 'pt' ? 'Pular para o conteúdo' : 'Skip to content'}</a>
    <header className="header"><div className="header-inner livna-header">
      <a href="#projects" className="logo" aria-label={t.back}>livna<span>.</span></a>
      <nav aria-label={language === 'pt' ? 'Navegação principal' : 'Main navigation'}>{t.nav.map((item, i) => <a key={item} href={['#livna-about', '#livna-solutions', '#livna-contact'][i]} onClick={scrollToSection}>{item}</a>)}</nav>
      <div className="languages" role="group" aria-label={language === 'pt' ? 'Idioma' : 'Language'}><button aria-pressed={language === 'pt'} onClick={() => setLanguage('pt')} lang="pt-BR">PT</button><span>/</span><button aria-pressed={language === 'en'} onClick={() => setLanguage('en')} lang="en">EN</button></div>
    </div></header>
    <main id="livna-main">
      <section className="livna-hero wrap"><div className="livna-hero-content">
        <p className="eyebrow">{t.label}</p><p className="livna-wordmark">livna<span>.</span>ai</p><h1>{t.title}</h1><p className="hero-intro">{t.intro}</p>
        <div className="actions"><a className="button primary" href="#livna-solutions" onClick={scrollToSection}>{t.solutions} <ArrowUpRight size={18}/></a><a className="button secondary" href="#livna-contact" onClick={scrollToSection}>{t.contact} <ArrowUpRight size={18}/></a></div>
        </div>
        <div className="livna-mark livna-hero-mark" aria-hidden="true"><span>LIVNA / AI</span><strong>livna<span>.</span></strong><span>IA + AUTOMAÇÃO</span></div>
      </section>
      <section id="livna-about" className="section wrap livna-about"><p className="eyebrow">01 / {t.nav[0]}</p><h2>{t.about}</h2><p>{t.aboutText}</p></section>
      <section id="livna-solutions" className="section border-section"><div className="wrap"><div className="section-head"><div><p className="eyebrow">02 / {t.nav[1]}</p><h2>{t.solutions}</h2></div><p>{t.solutionsIntro}</p></div><div className="services-grid livna-solutions">{t.names.map((name, i) => { const Icon = icons[i]; return <article className="service-card" key={name}><Icon size={28} aria-hidden="true"/><h3>{name}</h3><p>{t.desc[i]}</p></article>; })}</div></div></section>
      <section id="livna-contact" className="section wrap contact"><p className="eyebrow">03 / {t.nav[2]}</p><h2>{t.contact}</h2><p>{t.contactText}</p><a className="button primary" href={`mailto:${email}`}>{t.email} <ArrowUpRight size={18}/></a><p className="livna-back"><a href="#projects"><ArrowLeft size={16}/> {t.back}</a></p></section>
    </main>
    <footer><div className="wrap footer-inner"><span>{t.footer}</span><a href="#projects">{t.back} ↗</a></div></footer>
  </div>;
}
