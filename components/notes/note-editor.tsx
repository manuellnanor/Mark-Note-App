'use client'

import { Download } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface NoteEditorProps {
  title: string
  content: string
  onTitleChange: (title: string) => void
  onContentChange: (content: string) => void
}

export function NoteEditor({
  title,
  content,
  onTitleChange,
  onContentChange,
}: NoteEditorProps) {
  const handleDownload = () => {
    const filename = `${title || 'untitled'}.md`
    const blob = new Blob([content], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex h-full flex-col">
      <div className="mb-4 flex items-center gap-2">
        <Input
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="Note title..."
          className="flex-1 border-none bg-transparent px-0 text-xl font-semibold shadow-none focus-visible:ring-0"
        />
        <Button
          variant="ghost"
          size="icon"
          onClick={handleDownload}
          aria-label="Download note as markdown"
          title="Download as .md"
        >
          <Download className="size-5" />
        </Button>
      </div>
      <textarea
        value={content}
        onChange={(e) => onContentChange(e.target.value)}
        placeholder="Write your markdown here..."
        className="flex-1 resize-none bg-transparent font-mono text-sm outline-none placeholder:text-muted-foreground"
      />
    </div>
  )
}
