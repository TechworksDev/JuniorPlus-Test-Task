import notesRepository from './repository.js';
import type { Note } from './types.js';
import type { CreateNoteInput } from './schema.js';

class NoteService {
  async createNote(data: CreateNoteInput): Promise<Note> {
    return notesRepository.create(data);
  }

  async getAllNotes(): Promise<Note[]> {
    return notesRepository.getAll();
  }

  async getNoteById(id: string): Promise<Note | undefined> {
    return notesRepository.getById(id);
  }

  async updateNote(id: string, data: CreateNoteInput): Promise<Note | null> {
    const note = await notesRepository.getById(id);
    if (!note) {
      return null;
    }
    
    const updated = await notesRepository.update(id, { title: data.title, body: data.body ?? note.body });
    return updated ?? null;
  }

  async deleteNote(id: string): Promise<boolean> {
    const note = await notesRepository.getById(id);
    if (!note) {
      return false;
    }
    await notesRepository.delete(id);
    return true;
  }
}

export default new NoteService();
