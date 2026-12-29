import { Box, Container, Heading, Flex, HStack, VStack, Text, useColorModeValue } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import { useLocalizedData } from '@/hooks/useLocalizedData'
import DynamicIcon from '../DynamicIcon'

type SkillItem = string | { name: string; icon?: string; category?: string; group?: string }

const GROUP_ORDER = ['core', 'train', 'agent'] as const

const SkillsSection: React.FC = () => {
  const { t } = useTranslation()
  const { siteOwner } = useLocalizedData()
  const skills = (siteOwner.skills ?? []) as SkillItem[]
  const tagBg = useColorModeValue('gray.100', 'gray.800')
  const tagColor = useColorModeValue('gray.700', 'gray.300')
  const iconColor = useColorModeValue('gray.500', 'gray.400')
  const groupColor = useColorModeValue('gray.600', 'gray.400')

  if (skills.length === 0) return null

  const getName = (s: SkillItem) => typeof s === 'string' ? s : s.name
  const getIcon = (s: SkillItem) => typeof s === 'string' ? undefined : s.icon
  const getGroup = (s: SkillItem) => typeof s === 'string' ? undefined : s.group

  const renderTag = (skill: SkillItem) => (
    <HStack
      key={getName(skill)}
      spacing={1.5}
      fontSize="xs"
      fontFamily="mono"
      px={2.5}
      py={1}
      bg={tagBg}
      color={tagColor}
      borderRadius="sm"
    >
      {getIcon(skill) && (
        <DynamicIcon name={getIcon(skill)!} boxSize={3} color={iconColor} />
      )}
      <Text>{getName(skill)}</Text>
    </HStack>
  )

  const groups = GROUP_ORDER
    .map((key) => ({ key, items: skills.filter((skill) => getGroup(skill) === key) }))
    .filter((group) => group.items.length > 0)
  const ungrouped = skills.filter((skill) => !getGroup(skill))

  return (
    <Box w="full">
      <Container maxW={["full", "full", "7xl"]} px={[2, 4, 8]}>
        <Flex align="center" gap={3} mb={4}>
          <Box h="2px" w="20px" bg="cyan.400" borderRadius="full" flexShrink={0} />
          <Heading size="md" fontWeight="semibold">{t('about.skills', 'Skills')}</Heading>
          <Box flex="1" h="1px" bg={useColorModeValue('gray.200', 'gray.700')} />
        </Flex>
        {groups.length > 0 ? (
          <VStack align="stretch" spacing={2.5} w="full">
            {groups.map((group) => (
              <Flex
                key={group.key}
                direction={['column', 'column', 'row']}
                align={['flex-start', 'flex-start', 'center']}
                gap={[1.5, 1.5, 4]}
              >
                <Text
                  w={['auto', 'auto', '170px']}
                  flexShrink={0}
                  fontSize="2xs"
                  fontFamily="mono"
                  color={groupColor}
                  textTransform="uppercase"
                  letterSpacing="wider"
                >
                  {t(`skills.${group.key}`)}
                </Text>
                <HStack spacing={2} flexWrap="wrap">
                  {group.items.map(renderTag)}
                </HStack>
              </Flex>
            ))}
            {ungrouped.length > 0 && (
              <HStack spacing={2} flexWrap="wrap">
                {ungrouped.map(renderTag)}
              </HStack>
            )}
          </VStack>
        ) : (
          <HStack spacing={2} flexWrap="wrap">
            {skills.map(renderTag)}
          </HStack>
        )}
      </Container>
    </Box>
  )
}

export default SkillsSection
