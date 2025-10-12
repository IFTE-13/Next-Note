import { ReactNode } from 'react'
import { 
  PenSquare, 
  Folder, 
  Cloud 
} from 'lucide-react'

interface Feature {
  icon: ReactNode
  title: string
  description: string
}

const features: Feature[] = [
  {
    icon: <PenSquare className="size-4" aria-hidden />,
    title: 'Simple Note Editor',
    description:
      'Write and edit notes effortlessly with a clean, distraction-free interface.',
  },
  {
    icon: <Folder className="size-4" aria-hidden />,
    title: 'Stay Organized',
    description:
      'Group your notes into folders and use tags to find what you need instantly.',
  },
  {
    icon: <Cloud className="size-4" aria-hidden />,
    title: 'Access Anywhere',
    description:
      'Your notes are securely stored and available from any device, anytime.',
  },
]

export default function Features() {
  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
        <div className="relative z-10 mx-auto max-w-xl space-y-6 text-center md:space-y-12">
          <h2 className="text-balance text-4xl font-medium lg:text-5xl">
            Everything you need to take better notes
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400">
            A simple, powerful, and organized way to keep your thoughts in one place.
          </p>
        </div>

        <div className="relative mx-auto grid max-w-4xl divide-x divide-y border *:p-12 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div key={index} className="space-y-3">
              <div className="flex items-center gap-2">
                {feature.icon}
                <h3 className="text-sm font-medium">{feature.title}</h3>
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}