'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import type { Note } from '@/lib/types'

const STORAGE_KEY = 'markdown-notes'
const DEBOUNCE_DELAY = 500

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
}

function getInitialNotes(): Note[] {
  if (typeof window === 'undefined') return []
  
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch {
      return []
    }
  }
  return []
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Load notes from localStorage on mount
  useEffect(() => {
    setNotes(getInitialNotes())
    setIsLoaded(true)
  }, [])

  // Debounced save to localStorage
  const saveToStorage = useCallback((notesToSave: Note[]) => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current)
    }
    
    saveTimeoutRef.current = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notesToSave))
    }, DEBOUNCE_DELAY)
  }, [])

  // Save whenever notes change
  useEffect(() => {
    if (isLoaded) {
      saveToStorage(notes)
    }
  }, [notes, isLoaded, saveToStorage])

  const createNote = useCallback((): Note => {
    const now = new Date().toISOString()
    const newNote: Note = {
      id: generateId(),
      title: 'Untitled Note',
      content: '',
      createdAt: now,
      updatedAt: now,
    }
    
    setNotes(prev => [newNote, ...prev])
    return newNote
  }, [])

  const updateNote = useCallback((id: string, updates: Partial<Pick<Note, 'title' | 'content'>>) => {
    setNotes(prev =>
      prev.map(note =>
        note.id === id
          ? { ...note, ...updates, updatedAt: new Date().toISOString() }
          : note
      )
    )
  }, [])

  const deleteNote = useCallback((id: string) => {
    setNotes(prev => prev.filter(note => note.id !== id))
  }, [])

  const getNote = useCallback((id: string): Note | undefined => {
    return notes.find(note => note.id === id)
  }, [notes])

  return {
    notes,
    isLoaded,
    createNote,
    updateNote,
    deleteNote,
    getNote,
  }
}
