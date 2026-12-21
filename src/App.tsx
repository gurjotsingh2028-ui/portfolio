import * as React from 'react'
import HelixRibbonHero, { type HelixProject } from './HelixRibbonHero'

const BG = '#0f3b2d'
const FG = '#f6efe3'
const EMAIL = 'gurjot.singh2028@mastersunion.org'
const LINKEDIN = 'https://www.linkedin.com/in/gurjot-singh-2856a71b4'
const GITHUB = 'https://github.com/gurjotsingh2028-ui'

const projects: HelixProject[] = [
  { src: 'img/vv.webp', title: 'Vyapar Voice' },
  { src: 'img/research.webp', title: 'Research agent' },
  { src: 'img/allhome-lead.webp', title: 'AllHome lead engine' },
  { src: 'img/consulting.webp', title: 'Consulting site' },
  { src: 'img/lender.webp', title: 'Euler lender router' },
  { src: 'img/modi.webp', title: 'Modi Illva case' },
  { src: 'img/humyn.webp', title: 'Humyn Labs floor' },
  { src: 'img/verdicts.webp', title: 'Verdicts' },
  { src: 'img/reel.webp', title: 'AllHome reel' },
]

type Row = { title: string; line: string; href?: string }

const work: Row[] = [
  {
    title: 'Vyapar Voice',
    line: 'A voice-first khata for kirana shops. Say the entry in Hindi, it lands in the ledger. Live app.',
    href: 'https://vyapar.gurjotsingh.me/vyapar-voice/',
  },
  {
    title: 'Research agent',
    line: 'A business question in, a chapter-by-chapter report with dated sources out. Live tool.',
    href: 'https://research-agent-8fj.pages.dev',
  },
  {
    title: 'AllHome lead engine',
    line: 'Lead list to human conversation: enrich, match to brand, draft the first touch, score it, route it to a person. The assignment that turned into the internship.',
  },
  {
    title: 'Consulting site',
    line: 'The shop window: what I build, how I work, and the live builds you can open. Live.',
    href: 'https://consulting.gurjotsingh.me/',
  },
  {
    title: 'Euler lender router',
    line: 'Buyer intake, factor checks and lender routing for Euler Motors commercial vehicle financing. Live prototype.',
    href: 'https://lender-router.vercel.app/',
  },
  {
    title: 'Modi Illva case',
    line: 'A process study and an AI opportunity case for Modi Illva, built as a deck and defended in a team interview.',
  },
  {
    title: 'Humyn Labs floor',
    line: 'A first-person 3D walkthrough of a factory where people and AI work the same shift. Live.',
    href: 'https://humyn-portfolio.vercel.app',
  },
  {
    title: 'Verdicts',
    line: 'A myth-or-fact game: 119 nutrition and fitness questions, streaks, ranks. Built with Akhil Surabattula for AI in Business 2. Live.',
    href: 'https://verdicts.games',
  },
  {
    title: 'AllHome reel',
    line: 'A 40-second consumer film for AllHome: a house telling its own story, shot by shot.',
  },
]

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="gs-section">
      <h2 className="gs-h2">{title}</h2>
      <div className="gs-body">{children}</div>
    </section>
  )
}

export default function App() {
  return (
    <main style={{ width: '100%' }}>
      <HelixRibbonHero
        greeting="Hey, I'm"
        name="Gurjot Singh"
        portrait="img/portrait.webp"
        portraitAlt="Gurjot Singh"
        projects={projects}
        brand="Gurjot Singh"
        links={[
          { label: 'Work', href: '#work' },
          { label: 'About', href: '#about' },
          { label: 'Contact', href: '#contact' },
        ]}
        cta={{ label: 'Email me', href: 'mailto:' + EMAIL }}
        count="( 9 projects )"
        bio="I build AI systems inside real businesses: a kirana shop's ledger that listens, a homebuilder's lead engine, a research agent that turns a business question into a sourced report."
        scrollHint="Scroll down"
        background={BG}
        foreground={FG}
      />

      <div className="gs-page">
        <Section id="work" title="Selected work">
          <ul className="gs-work">
            {work.map((w) => (
              <li key={w.title} className="gs-row">
                <div>
                  <h3 className="gs-row-title">
                    {w.href ? (
                      <a href={w.href} target="_blank" rel="noreferrer">
                        {w.title}
                      </a>
                    ) : (
                      w.title
                    )}
                  </h3>
                  <p className="gs-row-line">{w.line}</p>
                </div>
                {w.href ? (
                  <a className="gs-row-go" href={w.href} target="_blank" rel="noreferrer" aria-label={'Open ' + w.title}>
                    &#8599;
                  </a>
                ) : (
                  <span className="gs-row-go gs-row-go-off" aria-hidden="true">
                    &#183;
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="about" title="About">
          <p>
            I build AI systems inside businesses, not beside them. That starts with how the business
            actually makes money: the floor, the funnel, the handoffs, the places where a process
            breaks. Then I build the smallest thing that removes the break and put it in front of the
            person who has to use it.
          </p>
          <p>
            At Zomato I worked the support floor, first as an associate and then as a quality analyst:
            1,200+ QC cases, 350+ associates trained, a rebuilt training loop for new hires. In the
            founder's office at Prorata I helped drive a &#8377;25 Cr ad-to-equity partnership with HT
            Media Ventures and ran city-level go-to-market for a launch across Delhi NCR.
          </p>
          <p>
            I'm at Masters' Union in Gurugram for my MBA, finishing in 2028. From January 2027 I'm at
            AllHome in Mumbai, building AI marketing for a homebuilding company.
          </p>
          <p className="gs-ask">
            What I'm looking for: strategy, growth, founder's office and VC-operator work where the job
            is building, not advising.
          </p>
        </Section>

        <Section id="contact" title="Contact">
          <p>
            <a href={'mailto:' + EMAIL}>{EMAIL}</a>
            <br />
            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <span className="gs-sep">/</span>
            <a href={GITHUB} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </p>
        </Section>

        <footer className="gs-foot">
          <span>Gurjot Singh</span>
          <span>Gurugram, India</span>
        </footer>
      </div>
    </main>
  )
}
