import './Hero.css'
import { profile } from '../../data/portfolio'
import {
  ArrowIcon,
  ArrowDownIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  LocationIcon,
} from '../Icons'

const highlights = [
  'Node.js & Express',
  'Multi-Tenant SaaS',
  'Real-Time (Socket.IO)',
  'Stripe Payments',
  'MongoDB & Redis',
]

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="hero-badge">
            <span className="dot" />
            Available for opportunities
          </span>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="gradient-text">Huzaifa Nadeem</span>
          </h1>

          <h2 className="hero-role">
            {profile.title} <span className="sep">/</span> {profile.tagline}
          </h2>

          <p className="hero-text">
            I build the backends behind real products: multi-tenant SaaS, booking
            and matching engines, Stripe payments and payouts, and real-time
            features over Socket.IO, with React admin panels on top when needed.
            Currently shipping production systems at GlowingSoft Technologies.
          </p>

          <ul className="hero-highlights">
            {highlights.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View My Work <ArrowIcon />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get In Touch
            </a>
          </div>

          <div className="hero-links">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="icon-link"
            >
              <GithubIcon />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="icon-link"
            >
              <LinkedinIcon />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="icon-link"
            >
              <MailIcon />
            </a>
            <span className="hero-location">
              <LocationIcon width={15} height={15} /> {profile.location}
            </span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="code-card card">
            <div className="code-bar">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
              <span className="code-file">developer.js</span>
            </div>
            <pre className="code-body">
              <code>
                <span className="c-key">const</span>{' '}
                <span className="c-var">huzaifa</span> = {'{'}
                {'\n  '}
                <span className="c-prop">role</span>:{' '}
                <span className="c-str">&apos;{profile.title}&apos;</span>,
                {'\n  '}
                <span className="c-prop">backend</span>: [
                <span className="c-str">&apos;Node.js&apos;</span>,{' '}
                <span className="c-str">&apos;Express&apos;</span>,{' '}
                <span className="c-str">&apos;MongoDB&apos;</span>,{' '}
                <span className="c-str">&apos;Redis&apos;</span>],
                {'\n  '}
                <span className="c-prop">realtime</span>: [
                <span className="c-str">&apos;Socket.IO&apos;</span>,{' '}
                <span className="c-str">&apos;node-cron&apos;</span>],
                {'\n  '}
                <span className="c-prop">integrations</span>: [
                {'\n    '}
                <span className="c-str">&apos;Stripe Connect&apos;</span>,{' '}
                <span className="c-str">&apos;TrustID&apos;</span>,
                {'\n    '}
                <span className="c-str">&apos;AWS S3/SES&apos;</span>,{' '}
                <span className="c-str">&apos;Firebase&apos;</span>,
                {'\n  '}],
                {'\n  '}
                <span className="c-prop">shipping</span>: [
                <span className="c-str">&apos;Tempy Hub&apos;</span>,{' '}
                <span className="c-str">&apos;SWUPP&apos;</span>],
                {'\n'}
                {'}'}
              </code>
            </pre>
          </div>

          <div className="hero-stats">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="stat">
                <strong className="gradient-text">{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to about">
        <ArrowDownIcon />
      </a>
    </section>
  )
}

export default Hero
