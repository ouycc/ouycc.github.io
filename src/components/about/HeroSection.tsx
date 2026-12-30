import { Box, VStack, Text, useColorModeValue, Image, HStack, Container, Stack, Link, Flex, SimpleGrid, Heading, Tooltip } from '@chakra-ui/react'
import { motion, useReducedMotion } from 'framer-motion'
import { withBase } from '@/utils/asset'
import DynamicIcon from '../DynamicIcon'
import { useTranslation } from 'react-i18next'
import { heroSocialIcons } from '@/site.config'
import { useLocalizedData } from '@/hooks/useLocalizedData'

const MotionBox = motion(Box)
const MotionText = motion(Text)

interface ResearchItem {
  lab: string
  emoji: string
  advisor?: string
  focus: string
  role?: string
  period?: string
  link: string
}

interface EducationItem {
  course: string
  institution: string
  year: string
}

// Hero Section Component
interface HeroSectionProps {
  title: string
  avatar: string
  research?: ResearchItem[]
  researchLogos?: Record<string, string>
  education?: EducationItem[]
  educationLogos?: Record<string, string>
}

const HeroSection = ({ title, avatar, research = [], researchLogos = {}, education = [], educationLogos = {} }: HeroSectionProps) => {
  const { t, i18n } = useTranslation()
  const { siteOwner, siteConfig } = useLocalizedData()
  const reduceMotion = useReducedMotion()
  const headingColor = useColorModeValue('gray.800', 'white')
  const textColor = useColorModeValue('gray.600', 'gray.400')
  const bg = useColorModeValue('gray.50', 'gray.900')
  const accentBg = useColorModeValue('blue.50', 'blue.900')
  const borderColor = useColorModeValue('gray.200', 'gray.700')
  const cardBg = useColorModeValue('white', 'gray.800')
  const accentText = useColorModeValue('cyan.700', 'cyan.300')
  const accentColor = useColorModeValue('cyan.700', 'cyan.400')
  const promptColor = useColorModeValue('yellow.700', 'yellow.400')
  const heroIntro = siteConfig.heroIntro
  const avatarSrc = i18n.language?.toLowerCase().startsWith('zh') ? avatar : 'avatar-en.svg'

  return (
    <Box
      w="full"
      bg={bg}
      py={[3, 4, 6]}
      mt={[2, 3, 4]}
    >
      <Container maxW={["full", "full", "7xl"]} px={[2, 4, 8]}>
        <Stack
          direction={['column', 'column', 'row']}
          spacing={[3, 4, 6]}
          align="center"
          justify="space-between"
        >
          <VStack spacing={[2, 3]} align={['center', 'center', 'flex-start']} flex="1">
            <MotionText
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              as="h1"
              fontSize={["lg", "xl", "3xl"]}
              fontWeight="bold"
              color={headingColor}
              lineHeight="shorter"
              mb={[1, 2, 3]}
              display="flex"
              alignItems="center"
              gap={[1, 2]}
              flexWrap={["wrap", "wrap", "nowrap"]}
              textAlign={["center", "center", "left"]}
              w="full"
              sx={{
                justifyContent: ["center", "center", "flex-start"]
              }}
            >
              <MotionText
                as="span"
                color={promptColor}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                $
              </MotionText>
              <MotionText
                as="span"
                initial={{ width: 0 }}
                animate={{ width: "auto" }}
                transition={{ duration: 0.5, delay: 0.1 }}
                overflow="hidden"
                whiteSpace="nowrap"
                display="inline-block"
              >
                {t('hero.greeting')}{' '}
              </MotionText>
              <MotionText
                as="span"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2, delay: 0.6 }}
                color={accentColor}
                fontFamily="mono"
                display="flex"
                alignItems="center"
                gap={1}
              >
                <MotionText
                  as="span"
                  initial={{ width: 0 }}
                  animate={{ width: "auto" }}
                  transition={{ duration: 0.3, delay: 0.7 }}
                  overflow="hidden"
                  whiteSpace="nowrap"
                >
                  {siteOwner.name.display}
                </MotionText>
                <Box
                  as="span"
                  aria-hidden="true"
                  className="hero-cursor"
                  display="inline-block"
                  w="0.55em"
                  h="1em"
                  bg={accentColor}
                  borderRadius="1px"
                  flexShrink={0}
                />
              </MotionText>
            </MotionText>

            <HStack
              spacing={[1, 2]}
              mb={[1, 2, 2]}
              justify={['center', 'center', 'flex-start']}
              flexWrap="nowrap"
              w="full"
            >
              <Text color={promptColor} fontSize={["xs", "sm"]}>$</Text>
              <Text fontSize={["xs", "sm"]} color={useColorModeValue('gray.600', 'gray.400')}>{t('hero.sometimesI')}</Text>
              <Box h={["18px", "20px", "24px"]} overflow="hidden">
                <MotionBox
                  animate={reduceMotion ? { y: 0 } : { y: [0, -18, -36, -54, -72, -90, 0] }}
                  transition={reduceMotion ? { duration: 0 } : {
                    duration: 8,
                    times: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9],
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  {siteOwner.rotatingSubtitles.map((text, index) => (
                    <Text
                      key={index}
                      h={["18px", "20px", "24px"]}
                      color={accentColor}
                      fontWeight="bold"
                      fontSize={["xs", "sm"]}
                      fontFamily="mono"
                      whiteSpace="nowrap"
                    >
                      {text}
                    </Text>
                  ))}
                </MotionBox>
              </Box>
            </HStack>

            {/* Positioning: who I am, what I am looking for, and proof points */}
            {heroIntro && (
              <VStack align={['center', 'center', 'flex-start']} spacing={2.5} w="full" mb={[1, 2, 2]}>
                <Flex
                  w="full"
                  gap={[1.5, 2]}
                  flexWrap="wrap"
                  justify={['center', 'center', 'flex-start']}
                  align="center"
                >
                  {heroIntro.status && (
                    <HStack spacing={1.5}>
                      <DynamicIcon name="FaGraduationCap" boxSize={3.5} color={accentText} />
                      <Text fontSize={["xs", "sm"]} color={headingColor} fontWeight="medium">{heroIntro.status}</Text>
                    </HStack>
                  )}
                  {heroIntro.status && heroIntro.focus && (
                    <Text color={textColor} opacity={0.4} display={["none", "none", "inline"]}>|</Text>
                  )}
                  {heroIntro.focus && (
                    <HStack spacing={1.5}>
                      <DynamicIcon name="FaArrowRight" boxSize={3} color={accentText} />
                      <Text fontSize={["xs", "sm"]} color={accentText} fontWeight="medium">{heroIntro.focus}</Text>
                    </HStack>
                  )}
                </Flex>
                {heroIntro.metrics && heroIntro.metrics.length > 0 && (
                  <SimpleGrid columns={[2, 2, 4]} spacing={2} w="full">
                    {heroIntro.metrics.map((metric) => (
                      <HStack
                        key={metric.label}
                        spacing={2}
                        px={2.5}
                        py={1.5}
                        border="1px solid"
                        borderColor={borderColor}
                        borderRadius="sm"
                        bg={cardBg}
                        align="center"
                      >
                        <Text fontSize={["sm", "md"]} fontFamily="mono" fontWeight="bold" color={accentText} lineHeight="short" whiteSpace="nowrap">
                          {metric.value}
                        </Text>
                        <Text fontSize="2xs" color={textColor} lineHeight="short">{metric.label}</Text>
                      </HStack>
                    ))}
                  </SimpleGrid>
                )}
              </VStack>
            )}

            <Box w="full" borderTop="1px dashed" borderColor={useColorModeValue('gray.200', 'gray.700')} />

            {/* Research & Education compact section */}
            {(research.length > 0 || education.length > 0) && (
              <SimpleGrid columns={[1, 1, 2]} spacing={[3, 3, 4]} w="full">
                {research.length > 0 && (
                  <VStack align="start" spacing={2}>
                    <Heading size="xs" color={textColor} textTransform="uppercase" letterSpacing="wider" fontSize="2xs">
                      {t('about.researchAndIndustry', 'Research & Industry')}
                    </Heading>
                    {research.map((item, index) => {
                      const logo = researchLogos[item.lab]
                      return (
                        <Link key={index} href={item.link} isExternal _hover={{ textDecoration: 'none' }} w="full">
                          <HStack spacing={2.5} p={2} borderRadius="md" transition="all 0.2s" _hover={{ bg: useColorModeValue('gray.100', 'gray.700') }}>
                            {logo ? (
                              <Image src={withBase(logo)} alt={item.lab} w="28px" h="28px" borderRadius="sm" objectFit="contain" flexShrink={0} />
                            ) : (
                              <Flex w="28px" h="28px" borderRadius="sm" bg={accentBg} align="center" justify="center" flexShrink={0}>
                                <Text fontSize="sm">{item.emoji}</Text>
                              </Flex>
                            )}
                            <VStack align="start" spacing={0} flex={1}>
                              <Text fontSize={["xs", "sm"]} fontWeight="medium" lineHeight="short" color={headingColor}>{item.lab}</Text>
                              {(item.role || item.period) && (
                                <Text fontSize="2xs" color={textColor} lineHeight="short" noOfLines={2}>
                                  {[item.role, item.period].filter(Boolean).join(' · ')}
                                </Text>
                              )}
                              <Text fontSize="2xs" color={textColor} lineHeight="short" noOfLines={2} opacity={0.85}>
                                {item.advisor ? `w/ ${item.advisor}` : item.focus}
                              </Text>
                            </VStack>
                          </HStack>
                        </Link>
                      )
                    })}
                  </VStack>
                )}
                {education.length > 0 && (
                  <VStack align="start" spacing={2}>
                    <Heading size="xs" color={textColor} textTransform="uppercase" letterSpacing="wider" fontSize="2xs">
                      {t('about.education', 'Education')}
                    </Heading>
                    {education.map((item, index) => {
                      const logo = educationLogos[item.institution]
                      return (
                        <HStack key={index} spacing={2.5} p={2} borderRadius="md" w="full">
                          {logo ? (
                            <Image src={withBase(logo)} alt={item.institution} w="28px" h="28px" borderRadius="sm" objectFit="contain" flexShrink={0} />
                          ) : (
                            <Flex w="28px" h="28px" borderRadius="sm" bg={accentBg} align="center" justify="center" flexShrink={0}>
                              <Text fontSize="sm" fontWeight="bold" color="blue.500">{item.institution.charAt(0)}</Text>
                            </Flex>
                          )}
                          <VStack align="start" spacing={0} flex={1}>
                            <Text fontSize={["xs", "sm"]} fontWeight="medium" lineHeight="short" color={headingColor}>{item.course}</Text>
                            <Text fontSize="2xs" color={textColor} lineHeight="short">{item.institution} · {item.year}</Text>
                          </VStack>
                        </HStack>
                      )
                    })}
                  </VStack>
                )}
              </SimpleGrid>
            )}

            <Box w="full" borderTop="1px dashed" borderColor={useColorModeValue('gray.200', 'gray.700')} />

            {/* Welcome + contact */}
            <Flex w="full" direction={['column', 'column', 'row']} align={['center', 'center', 'center']} gap={[2, 2, 4]}>
              <Text fontSize="xs" color={textColor} lineHeight="tall" textAlign={['center', 'center', 'left']} flex={1} fontStyle="italic">
                {siteConfig.tagline ?? ''}
              </Text>
              <HStack spacing={2} flexShrink={0}>
                <Link href={`mailto:${siteOwner.contact.academicEmail}`} isExternal _hover={{ textDecoration: 'none' }}>
                  <HStack spacing={1.5} color={textColor} transition="all 0.15s" _hover={{ color: accentColor }}>
                    <DynamicIcon name="FaEnvelope" boxSize={3.5} />
                    <Text fontSize="xs" fontFamily="mono">email</Text>
                  </HStack>
                </Link>
                {siteOwner.social.linkedin && (
                  <>
                    <Text color={textColor} opacity={0.2}>/</Text>
                    <Link href={siteOwner.social.linkedin} isExternal _hover={{ textDecoration: 'none' }}>
                      <HStack spacing={1.5} color={textColor} transition="all 0.15s" _hover={{ color: accentColor }}>
                        <DynamicIcon name="FaLinkedin" boxSize={3.5} />
                        <Text fontSize="xs" fontFamily="mono">linkedin</Text>
                      </HStack>
                    </Link>
                  </>
                )}
              </HStack>
            </Flex>
          </VStack>
          <MotionBox
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <VStack spacing={[2, 3]}>
              <Image
                src={withBase(`images/${avatarSrc}`)}
                alt={title}
                borderRadius="xl"
                boxSize={["150px", "180px", "220px"]}
                objectFit="cover"
              />
              {/* Social icons row below avatar */}
              <HStack spacing={[1, 1.5]} justify="center">
                {heroSocialIcons.map((item) => (
                  <Tooltip key={item.label} label={item.label} fontSize="xs" hasArrow placement="bottom" openDelay={200} fontFamily="mono">
                    <Link href={item.href} isExternal aria-label={item.label} _hover={{ textDecoration: 'none' }}>
                      <Box
                        p={1.5}
                        cursor="pointer"
                        color={useColorModeValue('gray.400', 'gray.500')}
                        transition="all 0.2s"
                        _hover={{ color: item.color, transform: 'scale(1.2)' }}
                      >
                        <DynamicIcon name={item.icon} boxSize={[3, 3.5]} />
                      </Box>
                    </Link>
                  </Tooltip>
                ))}
              </HStack>
              {((siteConfig.pets ?? []) as { name: string; emoji: string; image: string }[]).length > 0 && (
                <HStack spacing={[4, 5]} justify="center">
                  {((siteConfig.pets ?? []) as { name: string; emoji: string; image: string }[]).map((pet) => (
                    <VStack key={pet.name} spacing={2}>
                      {pet.image && (
                        <Image
                          src={pet.image.startsWith('/') ? withBase(pet.image) : pet.image}
                          alt={pet.name}
                          borderRadius="full"
                          boxSize={["40px", "50px"]}
                          objectFit="cover"
                        />
                      )}
                      <Text fontSize="sm" fontWeight="medium">{pet.name} {pet.emoji}</Text>
                    </VStack>
                  ))}
                </HStack>
              )}
            </VStack>
          </MotionBox>
        </Stack>
      </Container>
    </Box>
  )
}

export default HeroSection
