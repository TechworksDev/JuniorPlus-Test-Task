import { pool } from '../../db/pool.js';
import type { Note } from './types.js';
import type { CreateNoteInput } from './schema.js';

class NotesRepository {
  async create({ title, body }: CreateNoteInput): Promise<Note> {
    const { rows } = await pool.query<Note>(
      `INSERT INTO notes (title, body)
       VALUES ($1, $2)
       RETURNING *`,
      [title, body ?? null]
    );
    return rows[0];
  }

  async getAll(): Promise<Note[]> {
    const { rows } = await pool.query<Note>(
      `SELECT * FROM notes ORDER BY updated_at DESC`
    );
    return rows;
  }

  async getById(id: string): Promise<Note | undefined> {
    const { rows } = await pool.query<Note>(
      `SELECT * FROM notes WHERE id = $1`,
      [id]
    );
    return rows[0];
  }

  async update(id: string, { title, body }: Pick<Note, 'title' | 'body'>): Promise<Note | undefined> {
    const { rows } = await pool.query<Note>(
      `UPDATE notes
       SET title = $1, body = $2, updated_at = now()
       WHERE id = $3
       RETURNING *`,
      [title, body, id]
    );
    return rows[0];
  }

  async delete(id: string): Promise<void> {
    await pool.query(`DELETE FROM notes WHERE id = $1`, [id]);
  }
}

export default new NotesRepository();