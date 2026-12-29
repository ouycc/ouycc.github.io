import { Suspense, useEffect } from 'react'
import { Box, ChakraProvider } from '@chakra-ui/react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { siteConfig } from './site.config'
import { getTemplate, getResolvedSlots, SlotProvider } from './templates'
import './styles/globals.css'
import './i18n'

const META = {
  zh: {
    title: '尹晨 | 2027 届硕士 · 大模型算法方向',
    description: '尹晨，安徽大学人工智能学院计算机科学与技术硕士（2027 届），方向为大模型 Agent、后训练与评测。CVPR 2026 一作，FIE2026 微调赛道第 3 名，曾在字节跳动 Seed、智源、TeleAI 与长鑫存储实习。',
  },
  en: {
    title: 'Chen Yin | M.Sc. Student (Class of 2027) · LLM Agents, Post-training & Evaluation',
    description: 'Chen Yin is an M.Sc. student at Anhui University (Class of 2027) working on LLM agents, post-training, and evaluation. First author of CVPR 2026, FIE2026 Fine-Tuning Track 3rd place, with internships at ByteDance Seed, BAAI, TeleAI and CXMT.',
  },
} as const

function useDocumentMeta() {
  const { i18n } = useTranslation()

  useEffect(() => {
    const isZh = i18n.language?.toLowerCase().startsWith('zh')
    const meta = isZh ? META.zh : META.en
    document.documentElement.lang = isZh ? 'zh-CN' : 'en'
    document.title = meta.title

    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, key)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }

    setMeta('name', 'description', meta.description)
    setMeta('property', 'og:title', meta.title)
    setMeta('property', 'og:description', meta.description)
    setMeta('property', 'og:locale', isZh ? 'zh_CN' : 'en_US')
    setMeta('property', 'og:locale:alternate', isZh ? 'en_US' : 'zh_CN')
    setMeta('name', 'twitter:title', meta.title)
    setMeta('name', 'twitter:description', meta.description)
  }, [i18n.language])
}

function App() {
  useDocumentMeta()
  const features = siteConfig.features as Record<string, boolean>
  const cfg = siteConfig as Record<string, unknown>
  const template = getTemplate(cfg.template as string | undefined)
  const slots = getResolvedSlots(template, cfg.components as Record<string, string> | undefined)

  const { layout: TemplateLayout, pages, theme } = template

  return (
    <ChakraProvider theme={theme}>
      <SlotProvider slots={slots}>
        <Router basename={import.meta.env.BASE_URL}>
          <TemplateLayout>
            <Suspense fallback={<Box p={10} textAlign="center" fontFamily="mono" fontSize="sm" color="gray.500">loading…</Box>}>
              <Routes>
                <Route path="/" element={<pages.home />} />
                {features.publications && pages.publications && (
                  <Route path="/publications" element={<pages.publications />} />
                )}
                {features.projects && pages.projects && (
                  <Route path="/projects" element={<pages.projects />} />
                )}
                {features.articles && pages.articles && (
                  <Route path="/articles" element={<pages.articles />} />
                )}
                {features.experience && pages.experience && (
                  <Route path="/experience" element={<pages.experience />} />
                )}
                {features.guide !== false && pages.guide && (
                  <Route path="/guide" element={<pages.guide />} />
                )}
                {features.guide !== false && pages.guideDocs && (
                  <Route path="/docs" element={<pages.guideDocs />} />
                )}
              </Routes>
            </Suspense>
          </TemplateLayout>
        </Router>
      </SlotProvider>
    </ChakraProvider>
  )
}

export default App
