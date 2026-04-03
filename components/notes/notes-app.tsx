'use client'

import { useState, useMemo, useCallback, useEffect } from 'react'
import { useNotes } from '@/hooks/use-notes'
import { useTheme } from '@/hooks/use-theme'
import { Sidebar } from './sidebar'
import { NoteEditor } from './note-editor'
import { MarkdownPreview } from './markdown-preview'
import { EmptyState } from './empty-state'

export function NotesApp() {
  const { notes, isLoaded, createNote, updateNote, deleteNote, getNote } = useNotes()
  const { theme, toggleTheme, isLoaded: themeLoaded } = useTheme()
  
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  // Filter notes based on search query
  const filteredNotes = useMemo(() => {
    if (!searchQuery.trim()) return notes
    
    const query = searchQuery.toLowerCase()
    return notes.filter(
      note =>
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query)
    )
  }, [notes, searchQuery])

  // Get the currently selected note
  const selectedNote = useMemo(() => {
    if (!selectedNoteId) return null
    return getNote(selectedNoteId) || null
  }, [selectedNoteId, getNote])

  // Auto-select first note if none selected and notes exist
  useEffect(() => {
    if (isLoaded && !selectedNoteId && notes.length > 0) {
      setSelectedNoteId(notes[0].id)
    }
  }, [isLoaded, selectedNoteId, notes])

  // Clear selection if selected note is deleted
  useEffect(() => {
    if (selectedNoteId && !getNote(selectedNoteId)) {
      setSelectedNoteId(notes.length > 0 ? notes[0].id : null)
    }
  }, [notes, selectedNoteId, getNote])

  const handleCreateNote = useCallback(() => {
    const newNote = createNote()
    setSelectedNoteId(newNote.id)
    setSidebarOpen(false) // Close sidebar on mobile after creating
  }, [createNote])

  const handleSelectNote = useCallback((id: string) => {
    setSelectedNoteId(id)
    setSidebarOpen(false) // Close sidebar on mobile after selecting
  }, [])

  const handleDeleteNote = useCallback((id: string) => {
    deleteNote(id)
  }, [deleteNote])

  const handleTitleChange = useCallback((title: string) => {
    if (selectedNoteId) {
      updateNote(selectedNoteId, { title })
    }
  }, [selectedNoteId, updateNote])

  const handleContentChange = useCallback((content: string) => {
    if (selectedNoteId) {
      updateNote(selectedNoteId, { content })
    }
  }, [selectedNoteId, updateNote])

  // Loading state
  if (!isLoaded || !themeLoaded) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar
        notes={filteredNotes}
        selectedId={selectedNoteId}
        searchQuery={searchQuery}
        theme={theme}
        isOpen={sidebarOpen}
        onSearchChange={setSearchQuery}
        onSelectNote={handleSelectNote}
        onDeleteNote={handleDeleteNote}
        onCreateNote={handleCreateNote}
        onToggleTheme={toggleTheme}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Main Content */}
      <main className="flex flex-1 flex-col overflow-hidden">
        {selectedNote ? (
          <div className="flex flex-1 flex-col overflow-hidden lg:flex-row">
            {/* Editor */}
            <div className="flex flex-1 flex-col border-b p-4 lg:border-b-0 lg:border-r">
              <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                <span className="font-medium uppercase tracking-wider">Editor</span>
              </div>
              <div className="flex-1 overflow-auto">
                <NoteEditor
                  title={selectedNote.title}
                  content={selectedNote.content}
                  onTitleChange={handleTitleChange}
                  onContentChange={handleContentChange}
                />
              </div>
            </div>

            {/* Preview */}
            <div className="flex flex-1 flex-col overflow-hidden bg-muted/30 p-4">
              <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                <span className="font-medium uppercase tracking-wider">Preview</span>
              </div>
              <div className="flex-1 overflow-hidden">
                <MarkdownPreview content={selectedNote.content} />
              </div>
            </div>
          </div>
        ) : (
          <EmptyState onCreateNote={handleCreateNote} />
        )}
      </main>
    </div>
  )
}
