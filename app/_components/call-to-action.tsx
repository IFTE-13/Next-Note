import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function CallToAction() {
  return (
    <section className="py-16 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <h2 className="text-balance text-4xl font-semibold lg:text-5xl">
            Start Taking Notes That Matter
          </h2>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400">
            Organize your thoughts, jot down ideas, and stay productive — all in one simple app.
          </p>
            <Button asChild size="lg" className='m-8'>
              <Link href="/register">
                <span>Get Started</span>
              </Link>
            </Button>
        </div>
      </div>
    </section>
  )
}
