import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the ALIGN team with questions, feedback, or support requests.',
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
