import type { ReactNode } from 'react'
import { Box, Flex, Heading, useColorModeValue } from '@chakra-ui/react'

export const SECTION_TOTAL = 8

interface SectionHeadingProps {
  command: string
  index: number
  title: string
  badge?: ReactNode
}

const pad2 = (value: number) => String(value).padStart(2, '0')

const SectionHeading: React.FC<SectionHeadingProps> = ({ command, index, title, badge }) => {
  const lineColor = useColorModeValue('gray.200', 'gray.700')
  const promptColor = useColorModeValue('cyan.700', 'cyan.400')
  const commandColor = useColorModeValue('gray.500', 'gray.500')
  const indexColor = useColorModeValue('gray.400', 'gray.500')

  return (
    <Flex align="center" gap={[2, 2.5, 3]} mb={[3, 4]} w="full" flexWrap={['wrap', 'nowrap']}>
      <Box as="span" fontFamily="mono" fontSize="xs" letterSpacing="wide" whiteSpace="nowrap" flexShrink={0} lineHeight="1">
        <Box as="span" color={promptColor} mr={1.5} fontWeight="bold">❯</Box>
        <Box as="span" color={commandColor}>{command}</Box>
      </Box>
      <Box w="1px" h="12px" bg={lineColor} flexShrink={0} display={['none', 'block']} />
      <Heading size="md" fontWeight="semibold" whiteSpace="nowrap">{title}</Heading>
      {badge}
      <Box flex="1" h="1px" bg={lineColor} minW="12px" />
      <Box as="span" fontFamily="mono" fontSize="2xs" color={indexColor} letterSpacing="wider" whiteSpace="nowrap" flexShrink={0}>
        {pad2(index)} / {pad2(SECTION_TOTAL)}
      </Box>
    </Flex>
  )
}

export default SectionHeading
