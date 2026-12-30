import { useRef, useState } from 'react'
import { Box, Container, VStack, HStack, Text, Link, useColorModeValue } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import { useLocalizedData } from '@/hooks/useLocalizedData'
import DynamicIcon from '../DynamicIcon'
import { withBase } from '@/utils/asset'
import SectionHeading from '../SectionHeading'

const ContactSection: React.FC = () => {
  const { t } = useTranslation()
  const { siteOwner } = useLocalizedData()
  const textColor = useColorModeValue('gray.600', 'gray.400')
  const linkColor = useColorModeValue('gray.700', 'gray.200')
  const [copiedValue, setCopiedValue] = useState<string | null>(null)
  const copiedTimer = useRef<number | null>(null)

  const copyValue = async (value: string) => {
    let copied = false
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value)
        copied = true
      }
    } catch {
      copied = false
    }
    if (!copied) {
      try {
        const helper = document.createElement('textarea')
        helper.value = value
        helper.style.position = 'fixed'
        helper.style.opacity = '0'
        document.body.appendChild(helper)
        helper.select()
        copied = document.execCommand('copy')
        document.body.removeChild(helper)
      } catch {
        copied = false
      }
    }
    if (!copied) return
    setCopiedValue(value)
    if (copiedTimer.current) window.clearTimeout(copiedTimer.current)
    copiedTimer.current = window.setTimeout(() => setCopiedValue(null), 1600)
  }

  const items = [
    siteOwner.contact.email && { icon: 'FaEnvelope', label: t('contact.email', 'Email'), value: siteOwner.contact.email, href: `mailto:${siteOwner.contact.email}` },
    siteOwner.contact.academicEmail && siteOwner.contact.academicEmail !== siteOwner.contact.email && { icon: 'FaGraduationCap', label: t('contact.academicEmail', 'Academic'), value: siteOwner.contact.academicEmail, href: `mailto:${siteOwner.contact.academicEmail}` },
    siteOwner.contact.location && { icon: 'FaMapMarkerAlt', label: t('contact.location', 'Location'), value: siteOwner.contact.location },
    siteOwner.social.cv && { icon: 'FaFileAlt', label: t('contact.resume', 'CV / Resume:'), value: 'resume.pdf', href: withBase(siteOwner.social.cv) },
    siteOwner.social.github && { icon: 'FaGithub', label: 'GitHub', value: siteOwner.social.github, href: siteOwner.social.github },
    siteOwner.social.linkedin && { icon: 'FaLinkedin', label: 'LinkedIn', value: 'LinkedIn', href: siteOwner.social.linkedin },
    siteOwner.social.googleScholar && { icon: 'SiGooglescholar', label: 'Scholar', value: 'Google Scholar', href: siteOwner.social.googleScholar },
  ].filter(Boolean) as { icon: string; label: string; value: string; href?: string }[]

  if (items.length === 0) return null

  return (
    <Box w="full">
      <Container maxW={["full", "full", "7xl"]} px={[2, 4, 8]}>
        <SectionHeading command="mail ouycc" index={8} title={t('about.contact', 'Contact')} />
        <VStack spacing={2} align="stretch">
          {items.map((item) => (
            <HStack key={item.label} spacing={3}>
              <DynamicIcon name={item.icon} boxSize={3.5} color="cyan.400" />
              <Text fontSize="xs" color={textColor} minW="60px">{item.label}</Text>
              {item.href ? (
                <HStack spacing={2}>
                  <Link href={item.href} isExternal fontSize="xs" color={linkColor} fontFamily="mono" _hover={{ color: 'cyan.400' }}>
                    {item.value}
                  </Link>
                  {item.href.startsWith('mailto:') && (
                    <Box
                      as="button"
                      type="button"
                      onClick={() => copyValue(item.value)}
                      aria-label={`Copy ${item.value}`}
                      fontFamily="mono"
                      fontSize="2xs"
                      lineHeight="1.4"
                      minW="58px"
                      textAlign="center"
                      px={1.5}
                      py={0.5}
                      borderRadius="sm"
                      border="1px solid"
                      borderColor={copiedValue === item.value ? 'cyan.400' : 'transparent'}
                      color={copiedValue === item.value ? 'cyan.400' : textColor}
                      opacity={copiedValue === item.value ? 1 : 0.55}
                      cursor="pointer"
                      transition="all 0.15s"
                      _hover={{ color: 'cyan.400', borderColor: 'cyan.400', opacity: 1 }}
                    >
                      {copiedValue === item.value ? 'copied ✓' : 'copy'}
                    </Box>
                  )}
                </HStack>
              ) : (
                <Text fontSize="xs" color={linkColor} fontFamily="mono">{item.value}</Text>
              )}
            </HStack>
          ))}
        </VStack>
      </Container>
    </Box>
  )
}

export default ContactSection
