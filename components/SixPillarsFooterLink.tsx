'use client'

import Link from 'next/link'
import { useSession } from 'next-auth/react'

// The /pillars page is members only. Signed out visitors go to the public
// framework page instead so the link never lands them on a login wall.
export default function SixPillarsFooterLink() {
    const { status } = useSession()
    const href = status === 'authenticated' ? '/pillars' : '/p/the-framework'

    return (
        <Link href={href} className="footer__link">Six Pillars</Link>
    )
}
