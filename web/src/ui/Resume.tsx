import { motion } from 'framer-motion'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'

const SOCIAL_LINKS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sharan-gk-0106812ba',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/gksharan',
  },
  {
    id: 'reddit',
    label: 'Reddit',
    href: 'https://www.reddit.com/user/Waste-Influence506/?utm_source=share&utm_medium=web3x&utm_name=web3xcss&utm_term=1&utm_content=share_button',
  },
  {
    id: 'snapchat',
    label: 'Snapchat',
    href: 'https://www.snapchat.com/add/shara_n7?share_id=XN-wlP3SqxY&locale=en-IN',
  },
  {
    id: 'x',
    label: 'X',
    href: 'https://x.com/GK_sharan7',
  },
]

// Sharan GK's English résumé.
interface ResumeGroup {
  heading?: string
  logo?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
}
interface ResumeEntry {
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}
const RESUME = {
  title: 'Résumé',
  entries: [
    {
      period: 'Expected Sep 2027',
      place: 'Yenepoya University',
      role: 'MCA, Artificial Intelligence & Machine Learning · CGPA 8.00/10.0',
    },
    {
      period: '2022–2025',
      place: 'Canara College',
      role: 'B.Sc. Computer Science · CGPA 7.69/10.0',
    },
    {
      period: '2024–2026',
      place: 'AWS APAC Solutions Architecture – Virtual Experience (Forage)',
      points: [
        'Designed a scalable AWS Elastic Beanstalk architecture and presented it to technical and non-technical audiences.',
        'Deloitte Australia Cyber Job Simulation (Forage): analyzed web logs to identify suspicious behavior in a simulated breach.',
      ],
    },
    {
      period: 'MCA Mini-Project',
      place: 'Face Deblurring and Detection using Conditional GAN',
      role: 'Yenepoya Institute',
      points: [
        'Built a U-Net Conditional GAN in PyTorch, integrated CNN face detection, and created a Flask drag-and-drop app.',
        'Evaluated results with metrics and iterated on model performance.',
      ],
    },
    {
      period: 'MCA Mini-Project',
      place: 'Multimodal RAG – Conversational AI for PDF Understanding',
      role: 'Yenepoya Institute',
      points: [
        'Extracted text, tables, and images; connected Groq LLMs, Hugging Face embeddings, LangChain MultiVectorRetriever, and FAISS.',
        'Built a Streamlit UI with persistent document indexing and chat history.',
        'Certifications: CLLMSE (2025), Hugging Face Agents Course (2025), AWS AI Practitioner Challenge (2026), Microsoft Azure AI Essentials (2024).',
      ],
      groups: [{ heading: 'Find me online', links: SOCIAL_LINKS }],
    },
  ],
}

const POINT_ORDER = FOCUS_POINTS
const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading = group.link ? (
      <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">
        {group.heading}
      </a>
    ) : (
      <span>{group.heading}</span>
    )

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body 包住文字内容（点保持在外做时间轴标记）：移动端可给它加卡片衬底，
          且它紧贴内容高度，不含 tl-entry 用于排布的大 padding。
          用普通 div（非 motion）：framer 变体经 React context 穿透它，叶子元素仍是
          tl-entry 的直接 stagger 子级，入场动画与包裹前完全一致。 */}
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume() {
  const data = RESUME
  const entries = data.entries
  return (
    <section className="resume" lang="en">
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
