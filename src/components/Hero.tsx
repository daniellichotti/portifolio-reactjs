import { profile, roles } from '../data'
import { useTypewriter } from '../hooks/useTypewriter'
import { Download, GitHub, LinkedIn, Mail, Pin } from './Icons'
import { NetworkCanvas } from './NetworkCanvas'

export function Hero() {
  const role = useTypewriter(roles)

  return (
    <section id="top" className="hero">
      <NetworkCanvas />
      <div className="hero__glow" aria-hidden />
      <div className="container hero__content">
        <p className="hero__status">
          <span className="dot" /> Disponível para projetos e oportunidades
        </p>

        <h1 className="hero__title">
          <span className="hero__hello mono">olá, eu sou</span>
          <span className="hero__name">
            {profile.name.split(' ').map((w, i) => (
              <span key={w} className="hero__word" style={{ animationDelay: `${0.15 + i * 0.12}s` }}>
                {w}
              </span>
            ))}
          </span>
        </h1>

        <p className="hero__role mono">
          <span className="accent">$</span> {role}
          <span className="caret" />
        </p>

        <p className="hero__sub">
          Construo aplicações web completas e resilientemente hospedadas — do código em{' '}
          <strong>TypeScript</strong> e <strong>Python</strong> até o container no servidor{' '}
          <strong>Linux</strong>. Instrutor técnico, maker e apaixonado por entender como a
          tecnologia funciona por baixo do capô.
        </p>

        <div className="hero__actions">
          <a className="btn btn--primary" href="#projetos">
            Ver projetos
          </a>
          <a className="btn btn--ghost" href={profile.cv} download>
            <Download /> Baixar CV
          </a>
        </div>

        <div className="hero__social">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GitHub />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedIn />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="E-mail">
            <Mail />
          </a>
          <span className="hero__loc">
            <Pin width={16} height={16} /> {profile.location}
          </span>
        </div>
      </div>

      <a href="#sobre" className="hero__scroll" aria-label="Rolar para baixo">
        <span />
      </a>
    </section>
  )
}
