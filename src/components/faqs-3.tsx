'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { DynamicIcon, type IconName } from 'lucide-react/dynamic'
import Link from 'next/link'

type FAQItem = {
    id: string
    icon: IconName
    question: string
    answer: string
}

export default function FAQsThree() {
    const faqItems: FAQItem[] = [
        {
            id: 'item-1',
            icon: 'bot',
            question: 'What is agentcn?',
            answer:
                'agentcn is an open-source library of reusable AI agents you install into your codebase via CLI. Think shadcn/ui for UI, but for AI agents. You get prompts, tools, schemas, and provider adapters that you can edit and own.',
        },
        {
            id: 'item-2',
            icon: 'package',
            question: 'How do I install an agent?',
            answer:
                'Run a command like npx agentforge add pdf-agent. The agent code is copied into your project (for example under /agents/pdf-agent). Use it in your app and customize it as you like.',
        },
        {
            id: 'item-3',
            icon: 'users',
            question: 'Who is this for?',
            answer:
                'Developers, CTOs, and product teams who want AI features and automation with full control. We focus on TypeScript and Next.js first, with more stacks to come.',
        },
        {
            id: 'item-4',
            icon: 'code-2',
            question: 'Is it really open source?',
            answer:
                'Yes. The core library and agents are open source. We care about transparency, community, and no lock-in. We may offer optional paid templates and services later.',
        },
        {
            id: 'item-5',
            icon: 'layers',
            question: 'What kinds of agents are included?',
            answer:
                'We include agents for document and PDF processing, research, sales outreach, internal knowledge and onboarding, reporting, and workflow automation. All of them are built for real business use, not demos.',
        },
    ]

    return (
        <section className="bg-muted dark:bg-background py-20">
            <div className="mx-auto max-w-5xl px-4 md:px-6">
                <div className="flex flex-col gap-10 md:flex-row md:gap-16">
                    <div className="md:w-1/3">
                        <div className="sticky top-20">
                            <h2 className="mt-4 text-3xl font-bold">Frequently Asked Questions</h2>
                            <p className="text-muted-foreground mt-4">
                                Can't find what you're looking for?{' '}
                                <Link
                                    href="#"
                                    className="text-primary font-medium hover:underline">
                                    Contact us
                                </Link>
                            </p>
                        </div>
                    </div>
                    <div className="md:w-2/3">
                        <Accordion
                            type="single"
                            collapsible
                            className="w-full space-y-2">
                            {faqItems.map((item) => (
                                <AccordionItem
                                    key={item.id}
                                    value={item.id}
                                    className="bg-background shadow-xs rounded-lg border px-4 last:border-b">
                                    <AccordionTrigger className="cursor-pointer items-center py-5 hover:no-underline">
                                        <div className="flex items-center gap-3">
                                            <div className="flex size-6">
                                                <DynamicIcon
                                                    name={item.icon}
                                                    className="m-auto size-4"
                                                />
                                            </div>
                                            <span className="text-base">{item.question}</span>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="pb-5">
                                        <div className="px-9">
                                            <p className="text-base">{item.answer}</p>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </div>
            </div>
        </section>
    )
}
