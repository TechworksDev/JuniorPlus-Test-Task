import type { Request, Response } from 'express';
import { createNoteSchema } from './schema.js';
import notesService from './service.js';
import { NotFoundError, ValidationError } from '../../middleware/errors.js';

class NotesController {
  create = async (req: Request, res: Response): Promise<void> => {
    const parsed = createNoteSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ValidationError('Некорректное тело запроса', parsed.error.flatten().fieldErrors);
    }

    const note = await notesService.createNote(parsed.data);
    res.status(201).json({ data: note });
  };

  getAll = async (req: Request, res: Response): Promise<void> => {
    const notes = await notesService.getAllNotes();
    res.status(200).json({ data: notes });
  };

  getById = async (req: Request, res: Response): Promise<void> => {
    const id = String(req.params.id);
    const note = await notesService.getNoteById(id);
    if (!note) {
      throw new NotFoundError(`Заметка с id ${id} не найдена`);
    }
    res.status(200).json({ data: note });
  };

  update = async (req: Request, res: Response): Promise<void> => {
    const id = String(req.params.id);
    const parsed = createNoteSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ValidationError('Некорректное тело запроса', parsed.error.flatten().fieldErrors);
    }

    const updatedNote = await notesService.updateNote(id, parsed.data);
    if (!updatedNote) {
      throw new NotFoundError(`Заметка с id ${id} не найдена`);
    }
    res.status(200).json({ data: updatedNote });
  };

  remove = async (req: Request, res: Response): Promise<void> => {
    const id = String(req.params.id);
    const deleted = await notesService.deleteNote(id);
    if (!deleted) {
      throw new NotFoundError(`Заметка с id ${id} не найдена`);
    }
    res.status(200).json({ message: 'Заметка удалена', id: Number(id) });
  };
}

export default new NotesController();
