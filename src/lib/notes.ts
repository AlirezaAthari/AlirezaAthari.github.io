import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../config/site';

export type Note = CollectionEntry<'notes'>;

export function noteSlug(note: Note): string {
  const parts = note.id.split('/');
  return parts[parts.length - 1] ?? note.id;
}

export async function getNotes(locale: Locale): Promise<Note[]> {
  const notes = await getCollection('notes', ({ data }) => data.lang === locale);
  return notes.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'fa' ? 'fa-IR' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
