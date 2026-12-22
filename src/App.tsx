import * as React from 'react'
import HelixRibbonHero, { type HelixProject } from './HelixRibbonHero'

const BG = '#0f3b2d'
const FG = '#f6efe3'
const EMAIL = 'gurjot.singh2028@mastersunion.org'
const LINKEDIN = 'https://www.linkedin.com/in/gurjot-singh-2856a71b4'
const GITHUB = 'https://github.com/gurjotsingh2028-ui'

const projects: HelixProject[] = [
  { src: 'img/vv.webp', title: 'Vyapar Voice', href: '#case-vyapar-voice' },
  { src: 'img/research.webp', title: 'Research agent', href: '#case-research-agent' },
  { src: 'img/allhome-lead.webp', title: 'AllHome lead engine', href: '#case-allhome' },
  { src: 'img/consulting.webp', title: 'Consulting site', href: '#case-consulting' },
  { src: 'img/lender.webp', title: 'Euler lender router', href: '#case-euler' },
  { src: 'img/modi.webp', title: 'Modi Illva case', href: '#case-modi-illva' },
]

type Case = {
  id: string
  num: string
  title: string
  line: string
  img: string
  alt: string
  cap: string
  href?: string
  tag?: string
  paras: string[]
  next: string
  /** Tall screenshot: show it whole instead of cropping to the frame. */
  tall?: boolean
}

const cases: Case[] = [
  {
    id: 'case-vyapar-voice',
    num: '01',
    title: 'Vyapar Voice',
    line: 'A khata for kirana shops that works by voice.',
    img: 'img/cs-vv.webp',
    alt: 'The Vyapar Voice app open on its voice entry screen',
    cap: 'The live app, 21 December 2026',
    href: 'https://vyapar.gurjotsingh.me/vyapar-voice/',
    tall: true,
    paras: [
      'A kirana owner keeps udhaar in a paper notebook. The same man spends all day sending voice notes on WhatsApp, so his phone is the thing he already trusts. His accounts were the only part of the shop that still needed a pen.',
      'So I built the khata that listens. He says the entry in Hindi, Ramesh ko 500 udhaar diya, and the app writes it back to him. Nothing saves until he confirms it. After that it keeps a running balance for each customer, a dues list, and a CSV the accountant can open.',
      'Hindi speech becomes text, a parser pulls out the name, the amount and the direction, and the confirm step sits between the machine and the ledger. Typing is there for the days the microphone does not work. It runs in the browser, so there is nothing to install.',
      'It is live and I use it myself. Hindi and English screens, a home-screen icon, and cloud save when you sign in. Around it I built the rest of the brand, a series of short reels about a shopkeeper at closing time, a ten-slide pitch, and a pilot plan for ten shops in Delhi NCR.',
      'What it has not done yet is earn. No shop has paid for it, the pilot is still a plan, and voice capture on a mid-range Android is the first thing I would fix, because a demo that fails on the owner\u2019s own phone is the only review that matters.',
    ],
    next: 'run the ten-shop pilot myself, then the reminder that goes to the customer two days before the due date. That one needs the official WhatsApp Business API, a small backend and the owner\u2019s consent, which is why it is not in the app yet.',
  },
  {
    id: 'case-research-agent',
    num: '02',
    title: 'Research agent',
    line: 'A business problem in, a report you can hand to someone who will check it.',
    img: 'img/cs-research.webp',
    alt: 'The research agent tool with a business problem typed into it',
    cap: 'The live tool, 21 December 2026',
    href: 'https://research-agent-8fj.pages.dev',
    paras: [
      'Ask an AI a business question and you get an answer that sounds certain and cites nothing you can check. That answer is worth nothing the moment someone senior asks where it came from.',
      'This tool takes the problem and breaks it into the questions that would actually change the decision. It answers each one against dated sources, then writes the report chapter by chapter with the evidence attached to the claim.',
      'Quick mode gives four chapters in five to eight minutes, for a decision you need in this meeting. Deep mode runs nine chapters with a full evidence pass in about forty. Either way you can close the tab and come back to it.',
      'It runs on free tiers only, no card on any account, and the pipeline is automated end to end. The last full run produced a twenty four page report with sources on every claim and no human writing in the middle of it.',
    ],
    next: 'a source quality pass that flags any claim standing on one weak link, and a mode that writes the case against the recommendation, because a report is only as good as the strongest objection it survives.',
  },
  {
    id: 'case-allhome',
    num: '03',
    title: 'AllHome lead engine',
    line: 'From a lead list to a human conversation, with a person making the call.',
    img: 'img/cs-allhome.webp',
    alt: 'The funnel map from lead list to human conversation',
    cap: 'The funnel, page 9 of the assignment deck I sent AllHome',
    tag: 'Built for AllHome, internal',
    paras: [
      'AllHome sells premium architectural and interior products. Its problem is not traffic. A homeowner with a half-finished plan has to be matched to the right brand before anyone can sell them anything, and by the time a salesperson works out the match, the homeowner has moved on.',
      'So I built the engine behind the content. A lead arrives from a short-form property I built for homeowners, gets enriched into a real profile, gets matched to a brand as a hypothesis, and gets a first touch drafted from one true detail. Replies are classified, fit and intent are scored, and the lead is routed to a named person.',
      'The split is the point. The model does the language work, the enriching, the matching, the drafting, the reading of replies. The scoring arithmetic and the routing are plain rules, so anyone can explain why a lead landed where it did. Nothing is auto-sent. A person reads it and decides.',
      'It ran end to end on its own data before I showed it, and it is why AllHome took me. I start there on 4 January 2027 as an AI marketing intern in Mumbai, and the piece I own is Atlas, the project and its go-to-market both in my hands.',
    ],
    next: 'real leads instead of my sample, reply capture wired into their CRM, and a weekly read on which first lines actually get answers.',
  },
  {
    id: 'case-consulting',
    num: '04',
    title: 'Consulting site',
    line: 'One link that answers what I build, without me in the room.',
    img: 'img/cs-consulting.webp',
    alt: 'The consulting site hero',
    cap: 'The live site, 21 December 2026',
    href: 'https://consulting.gurjotsingh.me/',
    paras: [
      'I needed one link that answers what I do without me standing there explaining it. A list of services does not do that, and a CV does it worse.',
      'The consulting site is one page. Two builds that are actually live, how I work, the three shapes the work takes, advisory on a question, a build, or a pilot that runs in your accounts, and the route to reach me. Every claim on it is something you can open.',
      'It has become the thing I send instead of explaining myself, and the questions it gets tell me what to build next.',
    ],
    next: 'a third case with numbers in it once the Vyapar pilot has run. Two live builds and one with real usage beats three with none.',
  },
  {
    id: 'case-euler',
    num: '05',
    title: 'Euler lender router',
    line: 'A rejected buyer still has options. This shows which lender fits.',
    img: 'img/cs-lender.webp',
    alt: 'The lender router buyer intake dashboard',
    cap: 'The live prototype, 21 December 2026',
    href: 'https://lender-router.vercel.app/',
    paras: [
      'A borrower the bank turns down can still get an NBFC loan. The rate and the turnaround are different with every lender, and nobody in the chain shows the buyer or the dealer which one fits.',
      'So I built a router. You put in the buyer, CIBIL band, credit history, earnings, existing EMIs, tax proof, age, job stability, down payment, new or used vehicle, guarantor and KYC, and it returns a tier, the odds with a bank against an NBFC, the rate and turnaround to expect, a ranked lender list, and the factors that moved the rating.',
      'Every input is labelled. Where a factor is something lenders publish, the screen says so. Where I had to weight it myself, the screen says that too, so nobody mistakes my assumption for a lender\u2019s rule. There is also a page that runs a hundred thousand simulated cases, which proves the logic holds together and proves nothing about real approval rates.',
      'I pitched it to Euler Motors as a concept for their commercial vehicle financing and the conversation is live. My own model puts their gain near ninety lakh a year on inputs I assumed, and I have said that to them rather than the bigger number that sounds better.',
    ],
    next: 'fifty de-identified past applications, to replace my weights with their actual approval pattern. That is the only way this stops being a good-looking prototype.',
  },
  {
    id: 'case-modi-illva',
    num: '06',
    title: 'Modi Illva case',
    line: 'Where AI goes first in an alcohol business that runs differently in every state.',
    img: 'img/cs-modi.webp',
    alt: 'The cover slide of the Modi Illva case deck',
    cap: 'The cover of the deck we submitted, 24 November 2026',
    tag: 'Team case, Masters\u2019 Union ELP',
    paras: [
      'Modi Illva makes and sells alcohol across more than twenty states, and every state has its own rules, its own price ladder and its own route to market. The case asked where AI creates value in twelve months, and what to start in the first ninety days.',
      'Our answer went through the value chain instead of the org chart. Sourcing, distillation and maturation, bottling, warehouse and logistics, sales and distribution, brand marketing, finance and compliance. We mapped more than five opportunities, ranked the top three, and took one deep.',
      'The one we took was stock risk. A stock-out is a lost sale and a stockpile is blocked working capital, and the prediction can sit on data the plant already has. The pilot is ninety days in Uttar Pradesh at Modinagar, on a few high-volume Rockford SKUs, with a person approving every action the system proposes.',
      'Every number in the deck is labelled an assumption. A thousand lost cases a month, twenty per cent recovered, twelve hundred rupees of contribution a case, which comes to about twenty-eight lakh a year against a first-year cost near twelve lakh. I would rather show the arithmetic than a round number with nothing behind it.',
      'My part was the value chain, the business impact and the prioritisation, and I presented the pilot, the economics and the risks. The team got an interview slot out of it.',
    ],
    next: 'a real data ask, batch, dispatch and stock records, before anyone promises a pilot.',
  },
]

const alsoBuilt: { title: string; line: string; href?: string }[] = [
  {
    title: 'Humyn Labs floor',
    line: 'A first-person walk through a factory where people and physical AI work the same shift. Six stops, one direction.',
    href: 'https://humyn-portfolio.vercel.app',
  },
  {
    title: 'Verdicts',
    line: 'A myth-or-fact game on nutrition and fitness, with streaks and ranks. Built with Akhil Surabattula for AI in Business 2.',
    href: 'https://verdicts.games',
  },
  {
    title: 'AllHome reel',
    line: 'A forty-second consumer film for AllHome, cut for the internship assignment.',
  },
]

type Stop = { when: string; org: string; role: string; detail: string }

const experience: Stop[] = [
  {
    when: '2026 - 28',
    org: "Masters' Union",
    role: 'MBA, PGP in Technology & Business Management',
    detail:
      'Young Leaders Cohort, Gurugram. President of the Google Fraternity, a 115-member community, and founder of ARC\u039bDES, a 50-member literature and research group.',
  },
  {
    when: '2025 - 26',
    org: 'Zomato (Eternal)',
    role: 'Quality Analyst',
    detail:
      'Zomato\u2019s support runs on a chatbot with a floor of people cleaning up after it, and I owned quality on that floor. I read the cases where the bot answered wrong or a refund went sideways, traced what had caused it, wrote the scripts and SOPs that came out of the trace, then trained the floor on them. 1,200+ QC cases reviewed, 350+ associates trained, chatbot accuracy up 16% and the escalation rate down 13%.',
  },
  {
    when: '2024',
    org: 'Prorata',
    role: "Founder's Office Intern, Bengaluru",
    detail:
      'Five months. Market research and execution on a \u20b925 Cr ad-to-equity partnership, and merchant onboarding across NCR. I owned the research the partnership was argued on and the merchant pipeline that followed it.',
  },
  {
    when: '2024',
    org: 'Mercedes-Benz',
    role: 'Summer Intern, Noida',
    detail:
      'Two months. Sold and marketed cars and worked with corporate fleet buyers. Dealership activations, customer-experience programmes and lead-generation campaigns, and the fleet conversations behind them.',
  },
  {
    when: '2023 - 24',
    org: '\u0160KODA Ring Road',
    role: 'Summer Intern, New Delhi',
    detail:
      'Six months. I ran the Kodiaq Drive Experience at JP Greens. 5,500+ leads and \u20b93.5 Cr of B2C car revenue in six months, and Best Intern at the end of it.',
  },
  {
    when: '2022 - 25',
    org: 'Delhi Skill & Entrepreneurship University',
    role: 'BBA',
    detail: 'CGPA 9.4, Rank 1 of 120, Programme Representative.',
  },
  {
    when: '2021',
    org: 'Canine Care',
    role: 'Digital Lead',
    detail:
      'Launched the ecommerce operation end to end, listings, payments, fulfilment and ads. \u20b93.5 lakh of revenue.',
  },
]

const buildingNow: { title: string; line: string; href?: string; note?: string }[] = [
  {
    title: 'Vyapar Voice',
    line: 'The khata that listens. Live, and the next thing on it is the ten-shop pilot.',
    href: 'https://vyapar.gurjotsingh.me/vyapar-voice/',
  },
  {
    title: 'Research agent',
    line: 'A business problem in, a sourced report out. Live.',
    href: 'https://research-agent-8fj.pages.dev',
  },
  {
    title: 'Gurjot OS',
    line: 'My own chief of staff. Career, learning, building and personal in one memory, running on my machine.',
    note: 'In build, no public link yet',
  },
]

const achievements: [string, string][] = [
  ['Gold Medalist, Rank 1 of 120', 'BBA, Delhi Skill & Entrepreneurship University, CGPA 9.4.'],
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
  // Phones get a shorter hero scroll: the same sequence plays over three
  // screens instead of five, so the page does not sit on an empty stage.
  const [heroScreens, setHeroScreens] = React.useState(5)
  React.useEffect(() => {
    const mq = window.matchMedia('(max-width: 719px)')
    const apply = () => setHeroScreens(mq.matches ? 3 : 5)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])

  return (
    <main style={{ width: '100%' }}>
      <HelixRibbonHero
        screens={heroScreens}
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
        count="( 6 case studies )"
        bio="I build AI systems inside real businesses: a kirana shop's ledger that listens, a homebuilder's lead engine, a research agent that turns a business question into a sourced report."
        scrollHint="Scroll down"
        background={BG}
        foreground={FG}
      />

      <div className="gs-page">
        <Section id="work" title="Selected work">
          <p className="gs-lede">
            Six builds, in the order I would show them. Each one has the problem, what I built, and
            what it has not done yet.
          </p>
          {cases.map((c) => (
            <article className="gs-case" id={c.id} key={c.id}>
              <header className="gs-case-head">
                <span className="gs-case-num">{c.num}</span>
                <div>
                  <h3 className="gs-case-title">{c.title}</h3>
                  <p className="gs-case-line">{c.line}</p>
                </div>
                {c.href ? (
                  <a className="gs-case-go" href={c.href} target="_blank" rel="noreferrer">
                    Open it &#8599;
                  </a>
                ) : (
                  <span className="gs-case-tag">{c.tag}</span>
                )}
              </header>
              <figure className={c.tall ? "gs-case-fig is-tall" : "gs-case-fig"}>
                <img src={c.img} alt={c.alt} loading="lazy" />
                <figcaption>{c.cap}</figcaption>
              </figure>
              <div className="gs-case-body">
                {c.paras.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                <p className="gs-case-next">
                  <span>Next</span> {c.next}
                </p>
              </div>
            </article>
          ))}

          <h3 className="gs-sub">Also built</h3>
          <ul className="gs-work">
            {alsoBuilt.map((w) => (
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

        <Section id="building" title="Building now">
          <ul className="gs-now-strip">
            {buildingNow.map((b) => (
              <li key={b.title}>
                <h3 className="gs-now-title">
                  {b.href ? (
                    <a href={b.href} target="_blank" rel="noreferrer">
                      {b.title} <span aria-hidden="true">&#8599;</span>
                    </a>
                  ) : (
                    b.title
                  )}
                </h3>
                <p className="gs-row-line">{b.line}</p>
                {b.note && <p className="gs-now-note">{b.note}</p>}
              </li>
            ))}
          </ul>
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
            I start on the floor. Before I build anything I want to watch the person who does the job
            now, because the real process is never the one in the deck. At Zomato that was a support
            floor cleaning up after a chatbot. At AllHome it is a homeowner halfway through a plan.
          </p>
          <p>
            Then I build the smallest thing that removes the break, and I put it in front of someone
            who will use it that week. A working flow with one honest failure teaches me more than a
            plan with no failure in it.
          </p>
          <p>
            I write things down. Numbers get labelled, assumptions get labelled, and if a claim cannot
            be checked I say so instead of dressing it up. The work I want is the kind where the answer
            has to survive contact with a customer.
          </p>
          <p>
            {"I\u2019m at Masters\u2019 Union in Gurugram for my MBA, graduating in 2028. From January 2027 I\u2019m in Mumbai at AllHome, building AI marketing for a homebuilding company."}
          </p>
          <p className="gs-ask">
            {"What I\u2019m looking for: strategy, growth, product operations, founder\u2019s office and VC-operator work where the job is building, not advising."}
          </p>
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
            {"Finishing the MBA at Masters\u2019 Union in 2028. From January 2027 I\u2019m at AllHome in Mumbai, building AI marketing for a homebuilding company."}
          </p>
          <p>
            Learning AI and automation, business analysis, financial modelling, and the operating
            details behind good customer experience.
          </p>
          <p className="gs-ask">
            {"Open to high-ownership strategy, growth, product operations and founder\u2019s office work."}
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
