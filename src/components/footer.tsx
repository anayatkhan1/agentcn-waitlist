import Link from 'next/link'
import { Logo } from '@/components/logo'

const links = [
    { title: 'Features', href: '#features' },
    { title: 'About', href: '#about' },
    { title: 'GitHub', href: '#' },
    { title: 'Contact', href: '#' },
]

export default function FooterSection() {
    return (
        <footer className="border-b bg-white py-12 dark:bg-transparent">
            <div className="mx-auto max-w-5xl px-6">
                <div className="flex flex-wrap items-center justify-between gap-6">
                    <div className="order-last flex flex-col items-center gap-2 md:order-first md:flex-row md:items-center md:gap-4">
                        <Link
                            href="/"
                            aria-label="agentcn home"
                            className="shrink-0">
                            <Logo className="text-muted-foreground h-5 w-auto" />
                        </Link>
                        <span className="text-muted-foreground text-center text-sm md:text-left">
                            © {new Date().getFullYear()} agentcn. All rights reserved.
                        </span>
                    </div>
                    <div className="order-first flex flex-wrap justify-center gap-6 text-sm md:order-last">
                        {links.map((link, index) => (
                            <Link
                                key={index}
                                href={link.href}
                                className="text-muted-foreground hover:text-primary block duration-150">
                                <span>{link.title}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    )
}
