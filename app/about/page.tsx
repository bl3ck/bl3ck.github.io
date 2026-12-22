import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/parent-containter'
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  OrcidIcon,
  XIcon,
} from '@/components/social-icons'
import portraitImage from '@/public/Tanue-Eugen-Bleck-Mbunwo-moon.jpg'

function SocialLink({
  className,
  href,
  children,
  icon: Icon,
}: {
  className?: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <li className={clsx(className, 'flex')}>
      <Link
        href={href}
        className="group flex text-sm font-medium transition text-zinc-200 hover:text-teal-500"
      >
        <Icon className="h-6 w-6 flex-none fill-zinc-500 transition group-hover:fill-teal-500" />
        <span className="ml-4">{children}</span>
      </Link>
    </li>
  )
}

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

export const metadata: Metadata = {
  title: 'About',
}

export default function About() {
  return (
    <Container className="mt-16 sm:mt-32">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-20">
          <div className="max-w-xs px-2.5 lg:max-w-none">
            <Image
              src={portraitImage}
              alt=""
              sizes="(min-width: 1024px) 32rem, 20rem"
              className="aspect-square grayscale rotate-3 rounded-2xl object-cover bg-zinc-800"
            />
          </div>
        </div>
        <div className="lg:order-first lg:row-span-2">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl text-zinc-100">
            Engineering Tools that Accelerate Discovery
          </h1>
          <div className="mt-6 space-y-7 text-base text-zinc-400">
            <p>
              I&apos;m a Software Engineer building trustworthy systems at the intersection of software, security, and materials design. In materials informatics, I work alongside researchers from institutions including Stanford, Michigan, Berkeley, Virginia Tech, and the University of Toronto to create software that accelerates discovery through AI, graph neural networks (GNNs), and modern web platforms.
            </p>
            <p>
              Previously at Aionics Inc, I led development of platforms for molecular property prediction, scientific data tracking, and cloud analytics, turning complex research workflows into reliable production products. Now based in San Francisco, I build AI-driven operational systems at BackOps AI while continuing open-source research on scientific AI integrity: MatSeal for post-quantum dataset provenance and zero-pickle model sealing, and MatGraphVerify for neuro-symbolic property verification.
            </p>
            <div>
              <h2>Core Values</h2>
              <ul className='list-disc pl-5 mt-2 space-y-1'>
                <li><b>Design with Purpose</b>: Every interface and protocol should feel clear and intentional.</li>
                <li><b>Verify Before Trusting</b>: Scientific data pipelines and ML artifacts need measurable integrity checks.</li>
                <li><b>Open by Nature</b>: Reproducible tools and benchmarks move the field forward faster when shared.</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="lg:pl-20">
          <ul role="list">
            <SocialLink href="https://www.linkedin.com/in/eugen-bleck/" icon={LinkedInIcon} className="mt-4">
              Follow on LinkedIn
            </SocialLink>
            <SocialLink href="https://github.com/bl3ck" icon={GitHubIcon} className="mt-4">
              Follow on GitHub
            </SocialLink>
            <SocialLink href="https://orcid.org/0009-0009-2310-8376" icon={OrcidIcon} className="mt-4">
              ORCID (0009-0009-2310-8376)
            </SocialLink>
            <SocialLink href="https://x.com/eugen_bleck" icon={XIcon} className="mt-4">
              Follow on X
            </SocialLink>
            <SocialLink href="https://www.instagram.com/eugen.bleck/" icon={InstagramIcon} className="mt-4">
              Follow on Instagram
            </SocialLink>
            <SocialLink
              href="mailto:eugenbleck@gmail.com"
              icon={MailIcon}
              className="mt-8 border-t pt-8 border-zinc-700/40"
            >
              eugenbleck@gmail.com
            </SocialLink>
          </ul>
        </div>
      </div>
    </Container>
  )
}
