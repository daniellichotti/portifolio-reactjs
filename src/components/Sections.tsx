import type { CSSProperties, MouseEvent, ReactNode } from 'react'
import { maker, pillars, profile, projects, stack, stats, timeline } from '../data'
import { Arrow, Cube, Drone, GitHub, LinkedIn, Mail, Radio } from './Icons'

function SectionHead({ num, kicker, title }: { num: string; kicker: string; title: ReactNode }) {
  return (
    <div className="section-head" data-reveal>
      <span className="mono section-head__kicker">
        <span className="accent">{num}.</span> {kicker}
      </span>
      <h2>{title}</h2>
    </div>
  )
}

const delay = (i: number) => ({ '--d': `${i * 90}ms` }) as CSSProperties

export function About() {
  return (
    <section id="sobre" className="section">
      <div className="container">
        <SectionHead num="01" kicker="sobre mim" title={<>Engenharia, ensino e <span className="grad">mão na massa</span></>} />

        <div className="about">
          <div className="about__text" data-reveal>
            <p>
              Sou <strong>Engenheiro da Computação formado pelo Inatel</strong>, pós-graduado em{' '}
              <strong>Full Stack Development</strong> pela Rocketseat e em{' '}
              <strong>Engenharia de Redes</strong> pelo Instituto Infnet. Atualmente estudo{' '}
              <strong>Engenharia de Inteligência Artificial</strong>.
            </p>
            <p>
              Trabalho como <strong>Instrutor Técnico</strong> no curso de Técnico em
              Desenvolvimento de Sistemas e também dou aulas em <strong>FabLab</strong>, ensinando
              impressão 3D, corte a laser e outros equipamentos de fabricação digital. Ensinar me
              obriga a entender profundamente — e a explicar problemas complexos com clareza.
            </p>
            <p>
              Meu diferencial é enxergar o sistema de ponta a ponta: da interface em React à API,
              do banco de dados ao container Docker atrás de um Nginx, do servidor Proxmox até o
              circuito eletrônico. Falo <strong>português</strong> e <strong>inglês</strong>.
            </p>

            <div className="stats">
              {stats.map((s) => (
                <div key={s.label} className="stat">
                  <span className="stat__value grad">{s.value}</span>
                  <span className="stat__label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="terminal" data-reveal>
            <div className="terminal__bar">
              <i /> <i /> <i />
              <span className="mono">daniel@homelab:~</span>
            </div>
            <pre className="mono terminal__body">
              <span className="accent">$</span> whoami{'\n'}
              <span className="muted">daniel-coelho-lichotti</span>{'\n\n'}
              <span className="accent">$</span> cat formacao.txt{'\n'}
              <span className="muted">Eng. Computação ··· Inatel (2023)</span>{'\n'}
              <span className="muted">Pós Full Stack ···· Rocketseat</span>{'\n'}
              <span className="muted">Pós Eng. Redes ···· Infnet</span>{'\n'}
              <span className="muted">Eng. de IA ········ cursando</span>{'\n\n'}
              <span className="accent">$</span> docker ps --format "{'{{.Names}}'}"{'\n'}
              <span className="ok">portfolio</span>{'\n'}
              <span className="ok">nginx-proxy</span>{'\n'}
              <span className="ok">postgres</span>{'\n\n'}
              <span className="accent">$</span> <span className="caret caret--block" />
            </pre>
          </div>
        </div>

        <div className="pillars">
          {pillars.map((p, i) => (
            <article key={p.title} className="pillar" data-reveal style={delay(i)}>
              <span className="pillar__icon">{p.icon}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Stack() {
  const all = stack.flatMap((l) => l.items)
  return (
    <section id="stack" className="section">
      <div className="container">
        <SectionHead num="02" kicker="stack técnica" title={<>Da interface ao <span className="grad">hardware</span></>} />
        <p className="section-lead" data-reveal>
          Organizada em camadas, como um sistema de verdade: cada uma sustenta a de cima.
        </p>

        <div className="layers">
          {stack.map((layer, i) => (
            <div
              key={layer.id}
              className="layer"
              data-reveal
              style={{ ...delay(i), '--c': layer.color } as CSSProperties}
            >
              <div className="layer__head">
                <span className="mono layer__idx">L{stack.length - i}</span>
                <div>
                  <h3>{layer.title}</h3>
                  <span className="layer__sub">{layer.subtitle}</span>
                </div>
              </div>
              <ul className="layer__items">
                {layer.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="marquee" aria-hidden>
        <div className="marquee__track mono">
          {[...all, ...all].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

function tilt(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width
  const y = (e.clientY - r.top) / r.height
  el.style.setProperty('--rx', `${(0.5 - y) * 8}deg`)
  el.style.setProperty('--ry', `${(x - 0.5) * 8}deg`)
  el.style.setProperty('--mx', `${x * 100}%`)
  el.style.setProperty('--my', `${y * 100}%`)
}

function untilt(e: MouseEvent<HTMLElement>) {
  e.currentTarget.style.setProperty('--rx', '0deg')
  e.currentTarget.style.setProperty('--ry', '0deg')
}

export function Projects() {
  return (
    <section id="projetos" className="section">
      <div className="container">
        <SectionHead num="03" kicker="projetos em destaque" title={<>Construir <span className="grad">e hospedar</span> de ponta a ponta</>} />

        <div className="projects">
          {projects.map((p, i) => (
            <div key={p.title} data-reveal style={delay(i)}>
              <article
                className="project"
                style={{ '--c': p.accent } as CSSProperties}
                onMouseMove={tilt}
                onMouseLeave={untilt}
              >
                <div className="project__top">
                  <span className="project__tag mono">{p.tag}</span>
                  <span className="project__num mono">0{i + 1}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.problem}</p>
                <p className="project__challenge">
                  <span className="mono">desafio →</span> {p.challenges}
                </p>
                <ul className="project__stack mono">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <div className="project__links">
                  {p.code && (
                    <a href={p.code} target="_blank" rel="noreferrer">
                      <GitHub width={18} height={18} /> Código
                    </a>
                  )}
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer">
                      <Arrow width={18} height={18} /> Demo
                    </a>
                  )}
                </div>
              </article>
            </div>
          ))}
        </div>

        <div className="center" data-reveal>
          <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noreferrer">
            <GitHub /> Ver tudo no GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

export function Timeline() {
  return (
    <section id="trajetoria" className="section">
      <div className="container">
        <SectionHead num="04" kicker="experiência & formação" title={<>Trajetória</>} />

        <ol className="timeline">
          {timeline.map((t, i) => (
            <li key={t.title} className={`tl tl--${t.kind}`} data-reveal style={delay(i)}>
              <span className={`tl__dot ${t.current ? 'tl__dot--live' : ''}`} />
              <div className="tl__card">
                <div className="tl__meta mono">
                  <span>{t.period}</span>
                  <span className="tl__kind">{t.kind === 'work' ? 'experiência' : 'formação'}</span>
                </div>
                <h3>{t.title}</h3>
                <span className="tl__place">{t.place}</span>
                <p>{t.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const makerIcons = { drone: Drone, radio: Radio, cube: Cube }

export function Maker() {
  return (
    <section id="maker" className="section">
      <div className="container">
        <SectionHead num="05" kicker="fora do código" title={<>Curioso, analítico e <span className="grad">hands-on</span></>} />
        <p className="section-lead" data-reveal>
          Quando não estou programando, provavelmente estou soldando um drone, testando uma antena
          ou fatiando uma peça para a impressora 3D.
        </p>

        <div className="maker">
          {maker.map((m, i) => {
            const Icon = makerIcons[m.icon]
            return (
              <article key={m.title} className="maker__card" data-reveal style={delay(i)}>
                <div className="maker__icon">
                  <Icon width={34} height={34} />
                </div>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contato" className="section contact">
      <div className="container">
        <div className="contact__box" data-reveal>
          <span className="mono section-head__kicker">
            <span className="accent">06.</span> contato
          </span>
          <h2>
            Vamos construir <span className="grad">algo juntos?</span>
          </h2>
          <p>
            Seja um projeto, uma vaga, uma parceria em educação ou só uma conversa sobre homelab e
            drones — minha caixa de entrada está aberta.
          </p>
          <a className="btn btn--primary btn--lg" href={`mailto:${profile.email}`}>
            <Mail /> {profile.email}
          </a>
          <div className="contact__social">
            <a href={profile.github} target="_blank" rel="noreferrer">
              <GitHub /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <LinkedIn /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner mono">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span className="footer__host">
          <span className="dot" /> Self-hosted com Docker &amp; Nginx
        </span>
      </div>
    </footer>
  )
}
