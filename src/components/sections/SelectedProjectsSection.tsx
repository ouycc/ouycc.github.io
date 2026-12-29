import { Box, Container, Flex, Heading, HStack, Link, SimpleGrid, Text, useColorMode, useColorModeValue } from '@chakra-ui/react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocalizedData } from '@/hooks/useLocalizedData'
import { buildCategoryThemes } from '@/config/theme'
import DynamicIcon from '../DynamicIcon'
import { withBase } from '@/utils/asset'
import type { ProjectItem } from '@/types'

const ROLE_KEY: Record<string, string> = {
  independent: 'projects.independent',
  lead: 'projects.lead',
  'tech-lead': 'projects.techLead',
  maintainer: 'projects.maintainer',
}

const ROLE_COLOR: Record<string, (dark: boolean) => string> = {
  independent: (dark) => (dark ? '#ebcb8b' : '#c47d46'),
  lead: (dark) => (dark ? '#d08770' : '#b35a2e'),
  'tech-lead': (dark) => (dark ? '#88c0d0' : '#2a769c'),
  maintainer: (dark) => (dark ? '#a3be8c' : '#36805a'),
}

const SelectedProjectsSection: React.FC = () => {
  const { t, i18n } = useTranslation()
  const { projects } = useLocalizedData()
  const { colorMode } = useColorMode()
  const isDark = colorMode === 'dark'
  const theme = buildCategoryThemes(isDark)

  const borderColor = useColorModeValue('gray.200', 'gray.700')
  const cardBg = useColorModeValue('white', 'gray.800')
  const headingColor = useColorModeValue('gray.800', 'gray.100')
  const textColor = useColorModeValue('gray.600', 'gray.400')
  const tagBg = useColorModeValue('gray.100', 'gray.800')
  const tagColor = useColorModeValue('gray.700', 'gray.300')
  const linkColor = useColorModeValue('gray.500', 'gray.400')

  const selected = useMemo(
    () =>
      (projects as ProjectItem[])
        .filter((project) => project.featured)
        .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
        .slice(0, 4),
    [projects],
  )

  if (selected.length === 0) return null

  const locale = i18n.language?.toLowerCase().startsWith('zh') ? 'zh-CN' : 'en-US'
  const fmtDate = (value?: string) => {
    if (!value) return ''
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return ''
    return date.toLocaleDateString(locale, { year: 'numeric', month: 'short' })
  }

  return (
    <Box w="full">
      <Container maxW={["full", "full", "7xl"]} px={[2, 4, 8]}>
        <Flex align="center" gap={3} mb={[3, 4]}>
          <Box h="2px" w="20px" bg="cyan.400" borderRadius="full" flexShrink={0} />
          <Heading size="md" fontWeight="semibold">{t('about.selectedProjects')}</Heading>
          <Box flex="1" h="1px" bg={borderColor} />
        </Flex>
        <SimpleGrid columns={[1, 1, 2]} spacing={[3, 4]}>
          {selected.map((project) => {
            const projectTheme = theme[project.category]
            const roleKey = project.role ? ROLE_KEY[project.role] : undefined
            const roleColor = ROLE_COLOR[project.role || 'independent']?.(isDark) ?? projectTheme.color
            const links = [
              ...(project.link ? [{ label: t('projects.source'), url: project.link }] : []),
              ...(project.extraLinks ?? []).filter((extra) => extra.url !== project.link),
            ]
            return (
              <Box
                key={project.title}
                p={[4, 4, 5]}
                bg={cardBg}
                border="1px solid"
                borderColor={borderColor}
                borderRadius="md"
                display="flex"
                flexDirection="column"
                transition="all 0.2s"
                _hover={{ borderColor: projectTheme.border, transform: 'translateY(-2px)' }}
              >
                <HStack spacing={2} mb={2} flexWrap="wrap">
                  <Box h="2px" w="14px" bg={projectTheme.color} borderRadius="full" />
                  <Text fontSize="2xs" fontFamily="mono" color={projectTheme.color} fontWeight="semibold" letterSpacing="wide" textTransform="uppercase">
                    {t(`category.${project.category}`)}
                  </Text>
                  {roleKey && (
                    <>
                      <Text fontSize="2xs" color={textColor} opacity={0.5}>/</Text>
                      <Text fontSize="2xs" fontFamily="mono" color={roleColor} fontWeight="bold">
                        {t(roleKey)}
                      </Text>
                    </>
                  )}
                  <Text fontSize="2xs" fontFamily="mono" color={textColor} ml="auto" flexShrink={0}>
                    {fmtDate(project.date)}
                  </Text>
                </HStack>
                <Text fontSize={['sm', 'sm', 'md']} fontWeight="semibold" lineHeight="tall" color={headingColor} mb={1}>
                  {project.title}
                </Text>
                {project.badge && (
                  <Text fontSize="xs" fontFamily="mono" color={projectTheme.color} fontWeight="semibold" mb={1.5}>
                    {project.badge}
                  </Text>
                )}
                <Text fontSize="xs" color={textColor} lineHeight="base" noOfLines={2} mb={2.5}>
                  {project.summary}
                </Text>
                <HStack spacing={1.5} flexWrap="wrap" mb={3}>
                  {project.tags.slice(0, 4).map((tag) => (
                    <Text key={tag} fontSize="3xs" fontFamily="mono" px={1.5} py={0.5} bg={tagBg} color={tagColor} borderRadius="sm">
                      {tag}
                    </Text>
                  ))}
                </HStack>
                <HStack spacing={3} mt="auto" pt={2.5} borderTop="1px dashed" borderColor={borderColor} flexWrap="wrap">
                  {links.map((link) => (
                    <Link key={link.url} href={link.url} isExternal _hover={{ textDecoration: 'none' }}>
                      <HStack spacing={1.5} color={textColor} fontSize="2xs" fontFamily="mono" transition="all 0.15s" _hover={{ color: 'cyan.400' }}>
                        <DynamicIcon name={link.url.includes('github.com') ? 'FaGithub' : 'FaGlobe'} boxSize={3} />
                        <Text>{link.label}</Text>
                      </HStack>
                    </Link>
                  ))}
                </HStack>
              </Box>
            )
          })}
        </SimpleGrid>
        <Box textAlign="center" pt={4}>
          <Link href={withBase('/projects')} _hover={{ textDecoration: 'none' }}>
            <HStack spacing={2} justify="center" color={linkColor} fontSize="sm" fontFamily="mono" transition="all 0.15s" _hover={{ color: 'cyan.400' }}>
              <Text>{t('about.viewAllProjects')}</Text>
              <Text>→</Text>
            </HStack>
          </Link>
        </Box>
      </Container>
    </Box>
  )
}

export default SelectedProjectsSection
