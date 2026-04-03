'use client'

import { Plus, FileText, PanelLeftClose, PanelLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SearchBar } from './search-bar'
import { NotesList } from './notes-list'
import { ThemeToggle } from './theme-toggle'
import { cn } from '@/lib/utils'
import type { Note } from '@/lib/types'

interface SidebarProps {
  notes: Note[]
  selectedId: string | null
  searchQuery: string
  theme: 'light' | 'dark'
  isOpen: boolean
  onSearchChange: (query: string) => void
  onSelectNote: (id: string) => void
  onDeleteNote: (id: string) => void
  onCreateNote: () => void
  onToggleTheme: () => void
  onToggleSidebar: () => void
}

export function Sidebar({
  notes,
  selectedId,
  searchQuery,
  theme,
  isOpen,
  onSearchChange,
  onSelectNote,
  onDeleteNote,
  onCreateNote,
  onToggleTheme,
  onToggleSidebar,
}: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm md:hidden"
          onClick={onToggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r bg-sidebar transition-transform duration-300 md:relative md:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b p-4">
          <div className="flex items-center gap-2">
            <FileText className="size-5 text-primary" />
            <h1 className="font-semibold">Notes</h1>
          </div>
          <div className="flex items-center gap-1">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleSidebar}
              className="md:hidden"
              aria-label="Close sidebar"
            >
              <PanelLeftClose className="size-5" />
            </Button>
          </div>
        </div>

        {/* Search & New Note */}
        <div className="flex flex-col gap-3 p-4">
          <Button onClick={onCreateNote} className="w-full gap-2">
            <Plus className="size-4" />
            New Note
          </Button>
          <SearchBar value={searchQuery} onChange={onSearchChange} />
        </div>

        {/* Notes List */}
        <div className="flex-1 overflow-hidden">
          <NotesList
            notes={notes}
            selectedId={selectedId}
            onSelect={onSelectNote}
            onDelete={onDeleteNote}
          />
        </div>
      </aside>

      {/* Mobile toggle button */}
      {!isOpen && (
        <Button
          variant="outline"
          size="icon"
          onClick={onToggleSidebar}
          className="fixed left-4 top-4 z-30 md:hidden"
          aria-label="Open sidebar"
        >
          <PanelLeft className="size-5" />
        </Button>
      )}
    </>
  )
}
