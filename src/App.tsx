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
    line: 'Lead list to human conversation: enrich, match to brand, draft the first touch, score it, route it to a person. The assignment behind the internship.',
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
    line: 'A process study and an AI opportunity case for Modi Illva, built as a team deck for the ELP submission.',
  },
  {
    title: 'Humyn Labs floor',
    line: 'A first-person 3D walkthrough of a factory where people and AI work the same shift. Live.',
    href: 'https://humyn-portfolio.vercel.app',
  },
  {
    title: 'Verdicts',
    line: 'A myth-or-fact game: nutrition and fitness questions, streaks and ranks. Built with Akhil Surabattula for AI in Business 2. Live.',
    href: 'https://verdicts.games',
  },
  {
    title: 'AllHome reel',
    line: 'A 40-second consumer film for AllHome, cut for the internship assignment.',
  },
]


type Stop = { when: string; org: string; role: string; detail: string }

const experience: Stop[] = [
  {
    when: '2026 - now',
    org: "Masters' Union",
    role: 'MBA, PGP in Technology & Business Management',
    detail: 'Young Leaders Cohort, Gurugram. President of the Google Fraternity, a 115-member community.',
  },
  {
    when: '2025 - 2026',
    org: 'Zomato (Eternal)',
    role: 'Quality Analyst',
    detail: 'Customer experience, quality systems, capacity planning and workflow improvement. 1,200+ QC cases and 350+ associates trained; improved chatbot accuracy by 16% and cut the escalation rate by 13%.',
  },
  {
    when: '2024',
    org: 'Prorata',
    role: "Founder's Office Intern",
    detail: 'Market research, execution on a \u20b925 Cr ad-to-equity partnership, and merchant onboarding across NCR.',
  },
  {
    when: '2024',
    org: 'Mercedes-Benz (Silver Arrows)',
    role: 'Summer Intern',
    detail: 'Dealership activations, customer-experience programmes and lead-generation campaigns.',
  },
  {
    when: '2023 - 2024',
    org: '\u0160KODA Ring Road',
    role: 'Summer Intern',
    detail: 'The Kodiaq Drive Experience at JP Greens: 5,500+ leads and \u20b93.5 Cr of B2C car revenue in six months.',
  },
  {
    when: '2022 - 2025',
    org: 'Delhi Skills & Entrepreneurship University',
    role: 'BBA',
    detail: 'CGPA 9.4, Rank 1 of 120, Programme Representative.',
  },
  {
    when: '2021',
    org: 'Canine Care',
    role: 'Digital Lead',
    detail: 'Launched the ecommerce operation end to end: listings, payments, fulfilment, ads. \u20b93.5 lakh of revenue.',
  },
]

const achievements: [string, string][] = [
  ['Gold Medalist, Rank 1 of 120', 'BBA, Delhi Skills & Entrepreneurship University, CGPA 9.4.'],
  ['\u20b925 Cr partnership supported', 'Ad-to-equity diligence and execution in the founder\u2019s office at Prorata.'],
  ['Best Intern, \u0160KODA Ring Road', 'For the Kodiaq Drive Experience and the lead follow-through behind it.'],
  ['President, Google Fraternity', 'Led a 115-member community at Masters\u2019 Union.'],
  ['Founder, ARC\u039bDES', 'Built a 50+ member literature and research community.'],
  ['McKinsey Forward \u00b7 V-Guard Big Idea', 'McKinsey Forward programme; V-Guard Big Idea, top 22 of 2,500.'],
]

const notes: [string, string, string][] = [
  ['Operations', 'Good operations are invisible until they break', 'Why the customer only notices a system when it stops helping them move forward.'],
  ['Product', 'What working in quality taught me about product', 'Quality work is not error-hunting. It is noticing where a product\u2019s promise and a customer\u2019s reality stop matching.'],
  ['GTM', 'The GTM is in the details', 'The practical work between a commercial plan and a market that is ready to respond.'],
]

const tools =
  'GTM strategy \u00b7 stakeholder management \u00b7 process optimisation \u00b7 AI & automation \u00b7 customer experience \u00b7 partnerships \u00b7 Excel \u00b7 Google Workspace'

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
                  <span className="gs-row-go gs-row-go-off" aria-hidden="true" />
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="gs-tl">
            {experience.map((e) => (
              <li key={e.org + e.when}>
                <span className="gs-tl-when">{e.when}</span>
                <div>
                  <h3 className="gs-row-title">{e.org}</h3>
                  <p className="gs-tl-role">{e.role}</p>
                  <p className="gs-row-line">{e.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="achievements" title="Achievements">
          <ul className="gs-ach">
            {achievements.map(([title, detail]) => (
              <li key={title}>
                <h3 className="gs-ach-title">{title}</h3>
                <p className="gs-row-line">{detail}</p>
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
            I'm at Masters' Union in Gurugram for my MBA, finishing in 2028. From January 2027 I'm at
            AllHome in Mumbai, building AI marketing for a homebuilding company.
          </p>
          <p>
            The systems that work beside us will only be as good as the people they learn from. That is
            the part of this I want to build.
          </p>
          <p className="gs-ask">
            What I'm looking for: strategy, growth, product operations, founder's office and
            VC-operator work where the job is building, not advising.
          </p>
          <h3 className="gs-sub">How I show up</h3>
          <ul className="gs-ach">
            <li>
              <h3 className="gs-ach-title">Get concrete</h3>
              <p className="gs-row-line">Good strategy should make the next decision easier.</p>
            </li>
            <li>
              <h3 className="gs-ach-title">Respect the system</h3>
              <p className="gs-row-line">Customer experience is built in the detail of operations.</p>
            </li>
            <li>
              <h3 className="gs-ach-title">Make momentum</h3>
              <p className="gs-row-line">Progress needs an owner, a rhythm and a visible outcome.</p>
            </li>
          </ul>
          <p className="gs-tools">{tools}</p>
        </Section>

        <Section id="writing" title="Writing">
          <ul className="gs-ach">
            {notes.map(([kind, title, line]) => (
              <li key={title}>
                <span className="gs-tl-when">{kind}</span>
                <h3 className="gs-ach-title">{title}</h3>
                <p className="gs-row-line">{line}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="now" title="Now">
          <p>
            Finishing the MBA at Masters' Union in 2028. From January 2027 I'm at AllHome in Mumbai,
            building AI marketing for a homebuilding company.
          </p>
          <p>
            Learning AI and automation, business analysis, financial modelling, and the operating
            details behind good customer experience.
          </p>
          <p className="gs-ask">
            Open to high-ownership strategy, growth, product operations and founder's office work.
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
            <br />
            <a href="tel:+919560772479">+91 95607 72479</a>
            <span className="gs-sep">/</span>
            <span>Gurugram, India</span>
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
