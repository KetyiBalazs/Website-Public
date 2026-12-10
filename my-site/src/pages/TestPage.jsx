import { Link } from 'react-router-dom'
import Button from '../components/Button'
import PageContainer from '../components/PageContainer'

export default function TestPage() {
  return (
    <section aria-label="Test" className="pt-[var(--page-padding-120)] pb-10">
      <PageContainer>
        <div className="mb-8">
          <Link
            to="/"
            className="text-[length:var(--font-14)] text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
          >
            ← Back
          </Link>
        </div>
        <h1 className="font-medium text-[var(--text)]">Test</h1>
        <div className="mt-[32px] flex flex-col gap-[16px]">
          <Button to="/essays" variant="red">
            Essays
          </Button>
          <input
            type="text"
            name="name"
            aria-label="Name"
            placeholder="Name"
            className="w-full rounded-full border border-[var(--border-divider)] bg-transparent px-4 py-2 text-[length:var(--font-14)] leading-[var(--font-22)] text-[var(--text)] placeholder:text-[var(--text-muted)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text)]"
          />
        </div>
      </PageContainer>
    </section>
  )
}
