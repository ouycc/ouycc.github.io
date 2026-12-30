import { Box, Container, Text, useColorModeValue } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import { useLocalizedData } from '@/hooks/useLocalizedData'
import SectionHeading from '../SectionHeading'

const BioSection: React.FC = () => {
  const { t } = useTranslation()
  const { about } = useLocalizedData()
  const textColor = useColorModeValue('gray.600', 'gray.400')

  if (!about.journey) return null

  return (
    <Box w="full">
      <Container maxW={["full", "full", "7xl"]} px={[2, 4, 8]}>
        <SectionHeading command="whoami" index={1} title={t('about.bio', 'About')} />
        <Text fontSize="sm" lineHeight="tall" color={textColor}>
          {about.journey}
        </Text>
      </Container>
    </Box>
  )
}

export default BioSection
