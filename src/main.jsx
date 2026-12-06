import React, { Suspense, lazy, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, Mail, Copy, Check, Menu, X, Award, Play, Pause } from 'lucide-react'
import {
  profile,
  engineeringPillars,
  backendPipeline,
  featuredStack,
  skillGroups,
  skillLogos,
  projects,
  certificates,
} from './data/portfolioData.js'
import Reveal from './components/Reveal.jsx'
import ScrambleText from './components/ScrambleText.jsx'
import './styles.css'

const CyberCore3D = lazy(() => import('./components/CyberCore3D.jsx'))

const episodes = [
  { id: 'inicio', num: '00', label: 'Início' },
  { id: 'sobre', num: '01', label: 'Sobre' },
  { id: 'filosofia', num: '02', label: 'Engenharia' },
  { id: 'skills', num: '03', label: 'Stack' },
  { id: 'pipeline', num: '04', label: 'Pipeline' },
  { id: 'projetos', num: '05', label: 'Projetos' },
  { id: 'cronologia', num: '06', label: 'Jornada' },
  { id: 'contato', num: '07', label: 'Contato' },
]

const stackFilters = [
  { id: 'all', label: 'Todas' },
  { id: 'backend', label: 'Backend' },
  { id: 'security', label: 'Segurança' },
  { id: 'data', label: 'Dados' },
  { id: 'web', label: 'Web' },
  { id: 'infra', label: 'Infra' },
]

const marqueeItems = [
  '3, 2, 1 — LET’S CODE',
  'JAVA 21',
  'SPRING BOOT',
  'APIs REST',
  'SPRING SECURITY',
  'JWT & OAUTH',
  'POSTGRESQL',
  'DOCKER',
  'PYTHON & DJANGO',
  'REACT & TYPESCRIPT',
  'JOÃO PESSOA · PB',
  'SEE YOU SPACE CODER',
]

const AkiraPillMark = () => (
  <svg className="akira-pill-svg" width="22" height="10" viewBox="0 0 22 10" fill="none" aria-hidden="true">
    <rect x="0.5" y="0.5" width="21" height="9" rx="4.5" stroke="#F3EFE6" strokeOpacity="0.45" />
    <path d="M5 1H11V9H5C2.79086 9 1 7.20914 1 5C1 2.79086 2.79086 1 5 1Z" fill="#E61E2A" />
    <path d="M11 1H17C19.2091 1 21 2.79086 21 5C21 7.20914 19.2091 9 17 9H11V1Z" fill="#F3EFE6" />
  </svg>
)

const NervArcMark = () => (
  <svg className="nerv-emblem-svg" width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
    <path d="M8 28A16 16 0 0 0 36 28" stroke="#E61E2A" strokeWidth="1.4" />
    <path d="M14 26L22 12L30 26" stroke="#E61E2A" strokeWidth="1.2" strokeOpacity="0.65" />
    <line x1="6" y1="22" x2="38" y2="22" stroke="#F3EFE6" strokeOpacity="0.22" strokeWidth="1" />
    <text x="22" y="20" textAnchor="middle" fill="#F3EFE6" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="700" letterSpacing="1.5">
      RF
    </text>
  </svg>
)

const EvaSyncWave = () => (
  <svg className="eva-sync-wave" viewBox="0 0 180 26" fill="none" aria-hidden="true">
    <line x1="0" y1="13" x2="180" y2="13" stroke="rgba(243,239,230,0.12)" strokeWidth="1" />
    <path
      className="sync-path-a"
      d="M0 13 Q 15 2, 30 13 T 60 13 T 90 13 T 120 13 T 150 13 T 180 13"
      stroke="#39FF88"
      strokeWidth="1.35"
    />
    <path
      className="sync-path-b"
      d="M0 13 Q 15 23, 30 13 T 60 13 T 90 13 T 120 13 T 150 13 T 180 13"
      stroke="#FF6B00"
      strokeWidth="1"
      strokeOpacity="0.7"
    />
  </svg>
)

function App() {
  const [introDone, setIntroDone] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollPct, setScrollPct] = useState(0)
  const [activeEp, setActiveEp] = useState('inicio')
  const [stackFilter, setStackFilter] = useState('all')
  const [activeStage, setActiveStage] = useState(0)
  const [autoPlayPipe, setAutoPlayPipe] = useState(true)
  const [copyState, setCopyState] = useState('')
  const [copiedCred, setCopiedCred] = useState('')

  // Brief Evangelion-inspired opening curtain (skipped if prefers-reduced-motion)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIntroDone(true)
      return
    }
    const timer = window.setTimeout(() => setIntroDone(true), 880)
    return () => window.clearTimeout(timer)
  }, [])

  // Track global scroll progress & active episode for HUD Rail
  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100))
      setScrollPct(pct)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const sectionEls = episodes
      .map((ep) => document.getElementById(ep.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveEp(entry.target.id)
          }
        })
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0 },
    )
    sectionEls.forEach((el) => observer.observe(el))

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  // Auto-cycle live backend pipeline animation
  useEffect(() => {
    if (!autoPlayPipe) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % backendPipeline.length)
    }, 3400)
    return () => window.clearInterval(id)
  }, [autoPlayPipe])

  const filteredSkills =
    stackFilter === 'all'
      ? skillGroups
      : skillGroups.filter((g) => g.id === stackFilter || (stackFilter === 'backend' && g.id === 'core'))

  const currentStage = backendPipeline[activeStage]

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyState('E-mail copiado.')
      window.setTimeout(() => setCopyState(''), 2800)
    } catch {
      setCopyState('Não foi possível copiar.')
    }
  }

  async function copyCredential(code) {
    try {
      await navigator.clipboard.writeText(code)
      setCopiedCred(code)
      window.setTimeout(() => setCopiedCred(''), 2200)
    } catch {
      // ignore
    }
  }

  return (
    <div className="journey-root">
      {/* Persistent Scroll-Reactive 3D WebGL World (Akira Grid + Eva A.T. Field + Bebop Rings) */}
      <Suspense fallback={null}>
        <CyberCore3D />
      </Suspense>
      <div className="journey-scrim" aria-hidden="true" />

      {/* Opening Evangelion Curtain */}
      <div className={`intro-curtain ${introDone ? 'is-done' : ''}`} aria-hidden={introDone}>
        <div className="intro-inner">
          <span className="intro-ep">EPISODE : 00</span>
          <strong className="intro-name">RYAN FALCÃO</strong>
          <div className="intro-slash" />
        </div>
      </div>

      <a className="skip-link" href="#sobre">
        Pular para o conteúdo
      </a>

      {/* STICKY HEADER + LIVE SCROLL PROGRESS LASER */}
      <header className="header">
        <div className="header-inner container">
          <a className="brand" href="#inicio" aria-label="Ryan Falcão, início">
            <span className="brand-bar" aria-hidden="true" />
            RYAN FALCÃO<em className="dot">.</em>
          </a>

          <nav
            className={`nav ${menuOpen ? 'is-open' : ''}`}
            aria-label="Navegação principal"
            id="navigation"
          >
            {episodes.slice(1).map((ep) => (
              <a
                key={ep.id}
                href={`#${ep.id}`}
                className={activeEp === ep.id ? 'is-current' : ''}
                onClick={() => setMenuOpen(false)}
              >
                <span>{ep.num}</span>
                {ep.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="navigation"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <div className="scroll-laser-track" aria-hidden="true">
          <div className="scroll-laser-fill" style={{ transform: `scaleX(${scrollPct / 100})` }} />
        </div>
      </header>

      {/* LEFT ARCHITECTURAL VERTICAL KATAKANA WATERMARK (Desktop) */}
      <div className="vertical-jp-rail" aria-hidden="true">
        <span>ファルカン // 新世紀コード · 28</span>
      </div>

      {/* RIGHT-SIDE EPISODE HUD RAIL (Desktop) */}
      <aside className="episode-rail" aria-label="Indicador de progresso por seção">
        <span className="rail-pct">{String(Math.round(scrollPct)).padStart(2, '0')}%</span>
        <div className="rail-nodes">
          {episodes.map((ep) => (
            <a
              key={ep.id}
              href={`#${ep.id}`}
              className={`rail-node ${activeEp === ep.id ? 'is-active' : ''}`}
              aria-label={`Ir para ${ep.label}`}
              title={`${ep.num} · ${ep.label}`}
            >
              <i />
              <span>{ep.num}</span>
            </a>
          ))}
        </div>
      </aside>

      <main className="journey-main">
        {/* ==============================================================
            EPISODE 00 — HERO (AKIRA HORIZON × EVANGELION TITLE × BEBOP MARQUEE)
           ============================================================== */}
        <section className="hero container" id="inicio" aria-labelledby="hero-title">
          <div className="hero-content">
            <div className="hero-eyebrow">
              <span className="ep-chip">EPISODE 00</span>
              <span className="ep-jp">新世紀バックエンド</span>
              <span className="ep-role">BACKEND · JAVA &amp; SPRING BOOT</span>
            </div>

            <h1 id="hero-title" className="hero-title">
              <span className="title-mask">
                <span className="title-line">RYAN</span>
              </span>
              <span className="title-mask">
                <span className="title-line delay-1">
                  FALCÃO<em className="dot">.</em>
                </span>
              </span>
            </h1>

            <p className="akira-line">
              <AkiraPillMark />
              <span>
                Código construído para <strong>E · S · C · A · L · A · R</strong>
              </span>
            </p>

            <p className="hero-desc">{profile.tagline}</p>

            <div className="hero-actions">
              <a className="btn btn-crimson" href="#projetos">
                Explorar projetos <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a className="btn btn-ghost" href="#pipeline">
                Ver arquitetura ao vivo
              </a>
            </div>

            <div className="hero-meta-links">
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <span className="hero-avail">
                <span className="jazz-eq" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                Disponível · {profile.location}
              </span>
            </div>
          </div>

          {/* Cowboy Bebop Opening Credits Kinetic Marquee */}
          <div className="bebop-marquee" aria-hidden="true">
            <div className="marquee-track">
              {[...marqueeItems, ...marqueeItems].map((item, i) => (
                <span key={i} className="marquee-item">
                  {item}
                  <i>//</i>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ==============================================================
            EPISODE 01 — SOBRE MIM (COWBOY BEBOP WARM EDITORIAL + REAL PHOTO)
           ============================================================== */}
        <section className="section container theme-bebop" id="sobre" aria-labelledby="sobre-title">
          <Reveal variant="rule" className="section-rule">
            <span className="rule-num">01</span>
            <ScrambleText text="SOBRE MIM" className="rule-name" />
            <span className="rule-stroke" aria-hidden="true" />
            <span className="rule-jp">第壱話 // PROFILE</span>
          </Reveal>

          <div className="about-grid">
            <Reveal variant="up" className="portrait-col">
              <figure className="portrait-figure">
                <div className="bebop-lamp-glow" aria-hidden="true" />
                <div className="portrait-frame">
                  <span className="corner-tick tl" aria-hidden="true" />
                  <span className="corner-tick br" aria-hidden="true" />
                  <img
                    src={profile.profilePhoto}
                    alt={profile.fullName}
                    className="portrait-img"
                    decoding="async"
                  />
                </div>
                <figcaption className="portrait-meta">
                  <span>SESSION 01 · {profile.shortName}</span>
                  <span>{profile.location}</span>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal variant="up" delay={120} className="about-copy">
              <h2 id="sobre-title" className="section-title">
                Prazer, Ryan.
                <br />
                <span>Backend é meu território.</span>
              </h2>

              <div className="about-prose">
                <p>
                  Sou <strong>{profile.fullName}</strong>, estudante de{' '}
                  <strong>{profile.course}</strong> em {profile.location}. Construo aplicações com
                  foco em <strong>Java, Spring Boot e APIs REST</strong>.
                </p>
                <p>
                  Gosto de conectar todas as engrenagens de uma solução: modelagem de dados, regras
                  de negócio, autenticação e interface. Também trabalho com{' '}
                  <strong>Python e Django</strong>, bancos relacionais, Docker e React/TypeScript.
                </p>
                <p>
                  Busco uma oportunidade para contribuir em equipe e continuar evoluindo em
                  arquitetura de software, segurança e sistemas preparados para crescer.
                </p>
              </div>

              <dl className="facts-grid">
                <div>
                  <dt>Formação</dt>
                  <dd>{profile.course}</dd>
                </div>
                <div>
                  <dt>Especialidade</dt>
                  <dd>Backend · Java &amp; Spring Boot</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </section>

        {/* ==============================================================
            EPISODE 02 — NOVA SEÇÃO: PILARES DE ENGENHARIA (EVANGELION CARDS)
           ============================================================== */}
        <section className="section container theme-eva section-eva-bg" id="filosofia" aria-labelledby="filosofia-title">
          <div className="nerv-hex-pattern" aria-hidden="true" />
          <Reveal variant="rule" className="section-rule">
            <span className="rule-num">02</span>
            <ScrambleText text="ENGENHARIA" className="rule-name" />
            <span className="rule-stroke" aria-hidden="true" />
            <span className="rule-jp">第弐話 // ARCHITECTURE</span>
          </Reveal>

          <Reveal variant="up" className="eva-feature-banner">
            <img
              src="/images/art/eva-unit01.jpg"
              alt="Arte editorial inspirada no EVA Unit-01 emergindo do fundo escuro"
              className="eva-feature-art"
              decoding="async"
            />
            <div className="eva-feature-scrim" aria-hidden="true" />
            <div className="eva-feature-copy">
              <div className="eva-unit-badge">
                <NervArcMark />
                <span>UNIT-01 // BACKEND ARCHITECTURE</span>
              </div>
              <h2 id="filosofia-title" className="section-title">
                Como eu projeto
                <br />
                <span>sistemas backend.</span>
              </h2>
              <p className="lead-copy">
                Três pilares que guiam meu código — do diagrama de entidade-relacionamento até a
                rota protegida em produção.
              </p>
            </div>
          </Reveal>

          <div className="pillars-grid">
            {engineeringPillars.map((pillar, i) => (
              <Reveal key={pillar.index} variant="up" delay={i * 110}>
                <article className="pillar-card">
                  <div className="pillar-top">
                    <span className="pillar-idx">{pillar.index}</span>
                    <span className="pillar-jp">{pillar.jp}</span>
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                  <ul className="pillar-metrics">
                    {pillar.metrics.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ==============================================================
            EPISODE 03 — STACK INTERATIVA COM FILTRO POR CAMADA
           ============================================================== */}
        <section className="section container theme-nerv" id="skills" aria-labelledby="stack-title">
          <Reveal variant="rule" className="section-rule">
            <span className="rule-num">03</span>
            <ScrambleText text="STACK TÉCNICA" className="rule-name" />
            <span className="rule-stroke" aria-hidden="true" />
            <span className="rule-jp">第参話 // SYSTEM CORE</span>
          </Reveal>

          <Reveal variant="up" className="section-intro-grid">
            <h2 id="stack-title" className="section-title">
              Núcleo e
              <br />
              <span>ecossistema.</span>
            </h2>
            <p className="lead-copy">
              Java e Spring Boot formam o centro operacional, conectados a segurança, bancos
              relacionais, containers e interfaces modernas.
            </p>
          </Reveal>

          <div className="core-strip">
            {featuredStack.map((item, i) => (
              <Reveal key={item.name} variant="up" delay={i * 100}>
                <article className="core-item">
                  <div className="core-top">
                    <span className="core-index">CORE // {item.index}</span>
                    <span className="core-icon">
                      <img src={item.icon} alt="" aria-hidden="true" loading="lazy" />
                    </span>
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Interactive Layer Filter */}
          <div className="filter-bar" role="tablist" aria-label="Filtrar stack por camada">
            {stackFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={stackFilter === f.id}
                className={`filter-tab ${stackFilter === f.id ? 'is-active' : ''}`}
                onClick={() => setStackFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="spec-table" role="list">
            {filteredSkills.map((group, idx) => (
              <Reveal key={group.title} variant="up" delay={idx * 60}>
                <div className="spec-row" role="listitem">
                  <div className="spec-col-idx">0{idx + 1}</div>
                  <div className="spec-col-title">
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                  </div>
                  <ul className="spec-col-items" aria-label={`Tecnologias de ${group.title}`}>
                    {group.items.map((item) => (
                      <li key={item}>
                        {skillLogos[item] && (
                          <span className="mini-icon" aria-hidden="true">
                            <img src={skillLogos[item]} alt="" loading="lazy" />
                          </span>
                        )}
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ==============================================================
            EPISODE 04 — NOVA SEÇÃO: PIPELINE BACKEND INTERATIVO AO VIVO
           ============================================================== */}
        <section className="section container theme-nerv" id="pipeline" aria-labelledby="pipe-title">
          <Reveal variant="rule" className="section-rule">
            <span className="rule-num">04</span>
            <ScrambleText text="CICLO DE UMA REQUISIÇÃO" className="rule-name" />
            <span className="rule-stroke" aria-hidden="true" />
            <span className="rule-jp">第四話 // LIVE PIPELINE</span>
          </Reveal>

          <Reveal variant="up" className="section-intro-grid">
            <h2 id="pipe-title" className="section-title">
              Nos bastidores
              <br />
              <span>de um request.</span>
            </h2>
            <p className="lead-copy">
              Clique em qualquer etapa abaixo para inspecionar como conecto interface, segurança JWT,
              regras Java/Spring Boot e persistência PostgreSQL.
            </p>
          </Reveal>

          <Reveal variant="up" delay={100} className="pipeline-shell">
            <div className="pipeline-nodes" role="tablist" aria-label="Etapas do pipeline backend">
              {backendPipeline.map((node, idx) => (
                <button
                  key={node.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeStage}
                  className={`pipe-node ${idx === activeStage ? 'is-active' : ''} ${idx < activeStage ? 'is-passed' : ''}`}
                  onClick={() => {
                    setActiveStage(idx)
                    setAutoPlayPipe(false)
                  }}
                >
                  <div className="pipe-node-head">
                    <span className="pipe-step">{node.step}</span>
                    <span className="pipe-latency">{node.latency}</span>
                  </div>
                  <strong>{node.layer}</strong>
                  <small>{node.tech}</small>
                  <span className="pipe-progress-bar" aria-hidden="true" />
                </button>
              ))}
            </div>

            <div className="pipeline-inspector" key={currentStage.id}>
              <div className="inspector-meta">
                <div>
                  <span className="inspector-tag">
                    STAGE {currentStage.step} // {currentStage.layer}
                  </span>
                  <h3>{currentStage.title}</h3>
                  <p>{currentStage.summary}</p>
                </div>

                <div className="pipe-controls-row">
                  <EvaSyncWave />
                  <button
                    type="button"
                    className="pipe-toggle"
                    onClick={() => setAutoPlayPipe((prev) => !prev)}
                    aria-label={autoPlayPipe ? 'Pausar ciclo automático' : 'Retomar ciclo automático'}
                  >
                    {autoPlayPipe ? <Pause size={13} /> : <Play size={13} />}
                    <span>{autoPlayPipe ? 'Auto' : 'Pausado'}</span>
                  </button>
                </div>
              </div>

              <pre className="inspector-code">
                <code>{currentStage.snippet}</code>
              </pre>
            </div>
          </Reveal>
        </section>

        {/* ==============================================================
            EPISODE 05 — PROJETOS (AKIRA SHUTTER REVEAL)
           ============================================================== */}
        <section className="section container theme-akira" id="projetos" aria-labelledby="projetos-title">
          <Reveal variant="rule" className="section-rule">
            <span className="rule-num">05</span>
            <ScrambleText text="PROJETOS" className="rule-name" />
            <span className="rule-stroke" aria-hidden="true" />
            <span className="rule-jp">第五話 // ARCHIVES</span>
          </Reveal>

          <Reveal variant="up" className="akira-feature-banner">
            <img
              src="/images/art/akira-bike.jpg"
              alt="Arte editorial minimalista inspirada na moto vermelha de Akira com rastros de luz"
              className="akira-feature-art"
              decoding="async"
            />
            <div className="akira-feature-scrim" aria-hidden="true" />
            <div className="akira-feature-copy">
              <span className="akira-banner-tag">NEO-TOKYO // PRODUCTION ARCHIVES</span>
              <h2 id="projetos-title" className="section-title">
                Missões em
                <br />
                <span>produção.</span>
              </h2>
              <p className="lead-copy">
                Três aplicações publicadas que mostram na prática modelagem de dados, integração
                Java&nbsp;+&nbsp;React e utilidade real.
              </p>
            </div>
          </Reveal>

          <div className="projects-index">
            {projects.map((project) => (
              <article className="project-item" key={project.title}>
                <Reveal variant="up" className="project-media-wrap">
                  <a
                    className="project-media"
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Abrir ${project.title} em nova aba`}
                  >
                    <img
                      src={project.image}
                      alt={`Captura da página inicial de ${project.title}`}
                      width={project.imageWidth}
                      height={project.imageHeight}
                      decoding="async"
                    />
                  </a>
                </Reveal>

                <Reveal variant="up" delay={100} className="project-content">
                  <div className="project-meta">
                    <span className="project-idx">CASE {project.caseId}</span>
                    <span>{project.category}</span>
                  </div>

                  <h3>{project.title}</h3>
                  <p className="project-desc">{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <a
                    className="project-link"
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visitar {project.domain} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </Reveal>
              </article>
            ))}
          </div>
          <p className="akira-poster-credits" aria-hidden="true">
            ENGINEERED BY RYAN FALCÃO · JAVA · SPRING BOOT · REACT · POSTGRESQL · DOCKER · JOÃO PESSOA, PB
          </p>
        </section>

        {/* ==============================================================
            EPISODE 06 — NOVA SEÇÃO: CRONOLOGIA & CERTIFICAÇÕES (TIMELINE ANIMADA)
           ============================================================== */}
        <section className="section container theme-bebop" id="cronologia" aria-labelledby="cert-title">
          <Reveal variant="rule" className="section-rule">
            <span className="rule-num">06</span>
            <ScrambleText text="JORNADA & REGISTROS" className="rule-name" />
            <span className="rule-stroke" aria-hidden="true" />
            <span className="rule-jp">第六話 // CHRONOLOGY</span>
          </Reveal>

          <Reveal variant="up" className="section-intro-grid">
            <h2 id="cert-title" className="section-title">
              Evolução
              <br />
              <span>contínua.</span>
            </h2>
            <p className="lead-copy">
              Certificações e marcos de 2026 em POO, Engenharia de Prompt, Azure Data Lake, Git e IA
              Generativa complementando a graduação em Engenharia de Software.
            </p>
          </Reveal>

          <div className="timeline">
            {certificates.map((cert, index) => (
              <Reveal key={cert.title} variant="up" delay={index * 80}>
                <article className="timeline-item">
                  <div className="timeline-marker" aria-hidden="true">
                    <span className="timeline-dot" />
                    <span className="timeline-year">{cert.yearTag}</span>
                  </div>

                  <div className="timeline-card">
                    <div className={`cert-logo ${cert.logo ? 'is-light' : ''}`} aria-hidden="true">
                      {cert.logo ? (
                        <img src={cert.logo} alt={cert.logoAlt} loading="lazy" />
                      ) : cert.issuer === 'Microsoft' ? (
                        <span className="ms-mark">
                          <i />
                          <i />
                          <i />
                          <i />
                        </span>
                      ) : (
                        <Award size={18} />
                      )}
                    </div>

                    <div className="timeline-body">
                      <span className="timeline-issuer">
                        {cert.issuer} · {cert.date}
                      </span>
                      <h3>{cert.title}</h3>

                      <div className="timeline-bottom">
                        {cert.skills.length > 0 && (
                          <div className="timeline-tags">
                            {cert.skills.map((s) => (
                              <span key={s}>{s}</span>
                            ))}
                          </div>
                        )}

                        {cert.credential && (
                          <div className="cert-cred">
                            <code>{cert.credential}</code>
                            <button
                              type="button"
                              onClick={() => copyCredential(cert.credential)}
                              aria-label="Copiar código da credencial"
                              title="Copiar credencial"
                            >
                              {copiedCred === cert.credential ? (
                                <Check size={13} />
                              ) : (
                                <Copy size={13} />
                              )}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ==============================================================
            EPISODE 07 — CONTATO & FINAL COWBOY BEBOP SIGN-OFF
           ============================================================== */}
        <section className="section container contact theme-akira" id="contato" aria-labelledby="contato-title">
          <Reveal variant="rule" className="section-rule">
            <span className="rule-num">07</span>
            <ScrambleText text="CONTATO" className="rule-name" />
            <span className="rule-stroke" aria-hidden="true" />
            <span className="rule-jp">最終話 // OPEN CHANNEL</span>
          </Reveal>

          <div className="contact-grid">
            <Reveal variant="up">
              <h2 id="contato-title" className="contact-title">
                Vamos
                <br />
                conversar<span className="dot">.</span>
              </h2>
              <p className="lead-copy">
                Disponível para oportunidades em desenvolvimento backend, projetos ou uma boa troca
                sobre arquitetura e tecnologia.
              </p>
            </Reveal>

            <Reveal variant="up" delay={120} className="contact-right">
              <div className="contact-actions">
                <a
                  className="btn btn-crimson"
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
                  <Mail size={15} aria-hidden="true" /> Enviar e-mail
                </a>
              </div>

              <div className="contact-list">
                <div className="contact-row">
                  <span>E-mail</span>
                  <div className="contact-email-val">
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="copy-inline"
                      aria-label="Copiar endereço de e-mail"
                    >
                      {copyState ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copyState ? 'Copiado' : 'Copiar'}</span>
                    </button>
                  </div>
                </div>
                <div className="contact-row">
                  <span>Telefone</span>
                  <span>{profile.phone}</span>
                </div>
                <div className="contact-row">
                  <span>Redes</span>
                  <div className="contact-socials">
                    <a href={profile.github} target="_blank" rel="noreferrer">
                      GitHub <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noreferrer">
                      LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer container">
        <span>© {new Date().getFullYear()} Ryan Falcão</span>
        <Reveal variant="up" as="span" className="footer-homage">
          SEE YOU SPACE CODER...
        </Reveal>
        <a href="#inicio">Topo ↑</a>
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
