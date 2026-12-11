import AmbientSection from '../components/AmbientSection'
import Button from '../components/Button'
import IntroSection from '../components/IntroSection'
import PageContainer from '../components/PageContainer'
import WritingSection from '../components/WritingSection'

export default function HomePage() {
  return (
    <>
      <IntroSection />
      <PageContainer>
        <WritingSection />
        <AmbientSection />
        <div className="pb-[var(--page-padding-200)]">
          <Button to="/essays" variant="red">
            Essays
          </Button>
        </div>
      </PageContainer>
    </>
  )
}
