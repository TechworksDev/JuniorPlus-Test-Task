import { z } from 'zod';

export const createNoteSchema = z.object({
  title: z.string().trim().min(1, 'title обязателен'),
  body: z.string().optional(),
});

export type CreateNoteInput = z.infer<typeof createNoteSchema>;
