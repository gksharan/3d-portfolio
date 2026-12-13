// English works data for Sharan GK's portfolio.

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  coverAlt?: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

export const WORKS: WorksLang = {
  title: 'Works',
  closeLabel: 'Back',
  openLabel: 'Explore',
  hint: 'Keep scrolling',
  awardsLabel: 'Awards',
  visitLabel: 'Visit site',
  detailPlaceholder: 'Project details',
  phImageLabel: 'Image / Video',
  phButtonLabel: 'Project link',
  countLabel: (n) => `${n} projects`,
  sections: [
    {
      id: 'vision',
      no: '01',
      title: 'Computer Vision',
      tagline: 'PyTorch · U-Net · Conditional GAN',
      coverAlt: 'Computer vision illustration showing face detection and conditional GAN restoration.',
      items: [
        {
          name: 'Face Deblurring and Detection using Conditional GAN',
          meta: 'U-Net Conditional GAN in PyTorch for face restoration, integrated CNN detection, and a Flask app.',
          tags: ['Python', 'PyTorch', 'OpenCV', 'Flask', 'CNN', 'Conditional GAN', 'U-Net'],
          slug: 'face-deblurring',
        },
      ],
    },
    {
      id: 'rag',
      no: '02',
      title: 'Generative AI',
      tagline: 'Multimodal RAG · Conversational PDF AI',
      coverAlt: 'Generative AI illustration showing a PDF question answered through multimodal retrieval.',
      items: [
        {
          name: 'Multimodal RAG – Conversational AI for PDF Understanding',
          meta: 'Multimodal PDF retrieval with Groq, Hugging Face, LangChain, FAISS, and Streamlit.',
          tags: ['Python', 'LangChain', 'Groq', 'Hugging Face', 'FAISS', 'Unstructured', 'Streamlit'],
          link: 'https://multimodal-rag-project.streamlit.app/',
          slug: 'multimodal-rag',
        },
      ],
    },
  ],
}

// Project artwork for the two portfolio sections, served from public/works/.
export const SECTION_COVERS: Record<string, string> = {
  vision: `${import.meta.env.BASE_URL}works/project1_computer_vision.svg`,
  rag: `${import.meta.env.BASE_URL}works/project2_generative_ai.svg`,
}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
