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
        <div className="mt-[32px]">
          <Button to="/essays" variant="red">
            Essays
          </Button>
        </div>
      </PageContainer>
    </section>
  )
}
