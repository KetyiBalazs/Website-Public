import AmbientSection from '../components/AmbientSection'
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
          <input
            type="text"
            name="name"
            aria-label="Name"
            placeholder="Name"
            className="w-full rounded-full border border-[var(--border-divider)] bg-transparent px-4 py-2 text-[length:var(--font-14)] leading-[var(--font-22)] text-[var(--text)] placeholder:text-[var(--text-muted)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text)]"
          />
        </div>
      </PageContainer>
    </>
  )
}
