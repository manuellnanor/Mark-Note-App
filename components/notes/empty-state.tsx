'use client'

import { FileText, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface EmptyStateProps {
  onCreateNote: () => void
}

export function EmptyState({ onCreateNote }: EmptyStateProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
      <div className="flex size-16 items-center justify-center rounded-full bg-muted">
        <FileText className="size-8 text-muted-foreground" />
      </div>
      <div>
        <h2 className="text-lg font-semibold">No note selected</h2>
        <p className="text-sm text-muted-foreground">
          Select a note from the sidebar or create a new one
        </p>
      </div>
      <Button onClick={onCreateNote} className="gap-2">
        <Plus className="size-4" />
        Create Note
      </Button>
    </div>
  )
}
