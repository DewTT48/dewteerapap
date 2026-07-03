export type TeachingSlideDeck = {
  slug: string
  title: string
  type: 'HTML' | 'PDF'
  sourceLabel: string
  sourceUrl?: string
  previewPages: number
  coverPage: number
  description: string
  titleLines?: string[]
}

export const teachingSlideDecks: TeachingSlideDeck[] = [
  {
    slug: 'jd-to-hr',
    title: 'เข้าใจงาน HR ทั้งระบบได้ จาก JD ฉบับเดียว',
    type: 'HTML',
    sourceLabel: 'Interactive HTML deck',
    sourceUrl: 'https://dewtt48.github.io/JD-to-HR/',
    previewPages: 12,
    coverPage: 1,
    description: 'ตัวอย่างเวิร์กช็อปที่พาอ่าน JD แล้วเชื่อมไปสู่งาน HR ทั้งระบบ',
    titleLines: ['เข้าใจงาน HR ทั้งระบบได้', 'จาก JD ฉบับเดียว']
  },
  {
    slug: 'from-hr-admin',
    title: 'From HR Admin to Business Partner',
    type: 'PDF',
    sourceLabel: 'PDF preview',
    previewPages: 17,
    coverPage: 1,
    description: 'มุมมอง HRBP Essentials สำหรับคนทำงาน HR ที่อยากยกระดับบทบาท',
    titleLines: ['From HR Admin', 'to Business Partner']
  },
  {
    slug: 'career-resilience',
    title: 'สร้างเกราะให้อาชีพ ในวันที่ AI เปลี่ยนการทำงาน',
    type: 'HTML',
    sourceLabel: 'Interactive HTML deck',
    sourceUrl: 'https://dewtt48.github.io/career-resilience-AI-era/',
    previewPages: 10,
    coverPage: 1,
    description: 'แนวคิด Career Resilience เพื่อเตรียมตัวทำงานในยุค AI',
    titleLines: ['สร้างเกราะให้อาชีพ', 'ในวันที่ AI เปลี่ยนการทำงาน']
  },
  {
    slug: 'ai-type',
    title: 'AI 3 แบบ ที่ทีมควรรู้จัก',
    type: 'HTML',
    sourceLabel: 'Interactive HTML deck',
    sourceUrl: 'https://dewtt48.github.io/AI-Type/',
    previewPages: 10,
    coverPage: 1,
    description: 'เปรียบเทียบ Chatbot, GPT สำหรับทีม และ WebApp ที่มี AI เป็น engine'
  },
  {
    slug: 'hr-ai-workflow',
    title: 'ฝึกสร้าง AI Workflow แรก ของคุณ',
    type: 'HTML',
    sourceLabel: 'Interactive HTML deck',
    sourceUrl: 'https://dewtt48.github.io/hr-ai-workflow/',
    previewPages: 12,
    coverPage: 1,
    description: 'จากงาน HR จริง สู่ logic ที่พร้อมต่อยอดเป็น AI Workflow',
    titleLines: ['ฝึกสร้าง AI Workflow แรก', 'ของคุณ']
  },
  {
    slug: 'ai-agent-quest',
    title: 'เปลี่ยน Workflow งาน HR ของคุณ ให้กลายเป็น AI Agent',
    type: 'HTML',
    sourceLabel: 'Interactive HTML deck',
    sourceUrl: 'https://dewtt48.github.io/AI-Agent-Quest/',
    previewPages: 6,
    coverPage: 1,
    description: 'ตัวอย่าง quest ที่พาเปลี่ยน workflow ให้เป็น AI Agent prototype',
    titleLines: ['เปลี่ยน Workflow งาน HR ของคุณ', 'ให้กลายเป็น AI Agent']
  }
]

export const getSlideImagePath = (slug: string, page: number) =>
  `/slide-previews/${slug}/page-${String(page).padStart(2, '0')}.png`

export const getTeachingSlideDeck = (slug: string) =>
  teachingSlideDecks.find((deck) => deck.slug === slug)
