'use client'

import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { cn } from '@/lib/utils'
import type { Note } from '@/lib/types'

interface NotesListProps {
  notes: Note[]
  selectedId: string | null
  onSelect: (id: string) => void
  onDelete: (id: string) => void
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined,
  })
}

export function NotesList({ notes, selectedId, onSelect, onDelete }: NotesListProps) {
  const [noteToDelete, setNoteToDelete] = useState<Note | null>(null)

  const handleDeleteClick = (e: React.MouseEvent, note: Note) => {
    e.stopPropagation()
    setNoteToDelete(note)
  }

  const handleConfirmDelete = () => {
    if (noteToDelete) {
      onDelete(noteToDelete.id)
      setNoteToDelete(null)
    }
  }

  if (notes.length === 0) {
    return (
      <div className="flex h-full items-center justify-center p-4 text-center text-muted-foreground">
        <p>No notes found</p>
      </div>
    )
  }

  return (
    <ScrollArea className="h-full">
      <div className="flex flex-col gap-1 p-2">
        {notes.map((note) => (
          <div
            key={note.id}
            className={cn(
              'group relative flex cursor-pointer flex-col gap-1 rounded-lg p-3 transition-colors',
              selectedId === note.id
                ? 'bg-accent text-accent-foreground'
                : 'hover:bg-muted'
            )}
            onClick={() => onSelect(note.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                onSelect(note.id)
              }
            }}
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="line-clamp-1 font-medium">
                {note.title || 'Untitled Note'}
              </h3>
              <Button
                variant="ghost"
                size="icon-sm"
                className="size-7 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                onClick={(e) => handleDeleteClick(e, note)}
                aria-label={`Delete ${note.title || 'Untitled Note'}`}
              >
                <Trash2 className="size-4 text-destructive" />
              </Button>
            </div>
            <p className="line-clamp-2 text-sm text-muted-foreground">
              {note.content.slice(0, 100) || 'No content'}
            </p>
            <time className="text-xs text-muted-foreground">
              {formatDate(note.updatedAt)}
            </time>
          </div>
        ))}
      </div>

      <AlertDialog open={!!noteToDelete} onOpenChange={(open) => !open && setNoteToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Note</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete &quot;{noteToDelete?.title || 'Untitled Note'}&quot;? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </ScrollArea>
  )
}
