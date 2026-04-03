'use client'

import ReactMarkdown from 'react-markdown'
import { ScrollArea } from '@/components/ui/scroll-area'

interface MarkdownPreviewProps {
  content: string
}

export function MarkdownPreview({ content }: MarkdownPreviewProps) {
  if (!content) {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        <p>Preview will appear here...</p>
      </div>
    )
  }

  return (
    <ScrollArea className="h-full">
      <article className="prose prose-sm dark:prose-invert max-w-none p-1">
        <ReactMarkdown
          components={{
            h1: ({ children }) => (
              <h1 className="mb-4 mt-6 text-2xl font-bold first:mt-0">{children}</h1>
            ),
            h2: ({ children }) => (
              <h2 className="mb-3 mt-5 text-xl font-semibold">{children}</h2>
            ),
            h3: ({ children }) => (
              <h3 className="mb-2 mt-4 text-lg font-semibold">{children}</h3>
            ),
            p: ({ children }) => (
              <p className="mb-4 leading-relaxed">{children}</p>
            ),
            ul: ({ children }) => (
              <ul className="mb-4 list-disc pl-6">{children}</ul>
            ),
            ol: ({ children }) => (
              <ol className="mb-4 list-decimal pl-6">{children}</ol>
            ),
            li: ({ children }) => <li className="mb-1">{children}</li>,
            code: ({ className, children }) => {
              const isInline = !className
              return isInline ? (
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">
                  {children}
                </code>
              ) : (
                <code className="block overflow-x-auto rounded-lg bg-muted p-4 font-mono text-sm">
                  {children}
                </code>
              )
            },
            pre: ({ children }) => (
              <pre className="mb-4 overflow-x-auto rounded-lg bg-muted p-4">
                {children}
              </pre>
            ),
            blockquote: ({ children }) => (
              <blockquote className="mb-4 border-l-4 border-muted-foreground/30 pl-4 italic">
                {children}
              </blockquote>
            ),
            a: ({ href, children }) => (
              <a
                href={href}
                className="text-primary underline underline-offset-2 hover:no-underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {children}
              </a>
            ),
            hr: () => <hr className="my-6 border-border" />,
            strong: ({ children }) => (
              <strong className="font-semibold">{children}</strong>
            ),
            em: ({ children }) => <em className="italic">{children}</em>,
          }}
        >
          {content}
        </ReactMarkdown>
      </article>
    </ScrollArea>
  )
}
