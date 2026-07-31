export type Note = {
  id: number;
  title: string;
  body: string | null;
  created_at: string;
  updated_at: string;
};

export type NoteInput = {
  title: string;
  body: string;
};

const API = '/api/v1/notes';

export async function getNotes(): Promise<Note[]> {
  const res = await fetch(API);
  const json = await res.json();
  return json.data;
}

export async function createNote(input: NoteInput): Promise<void> {
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error('Не удалось сохранить (заголовок обязателен)');
}

export async function updateNote(id: number, input: NoteInput): Promise<void> {
  const res = await fetch(`${API}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error('Не удалось сохранить (заголовок обязателен)');
}

export async function deleteNote(id: number): Promise<void> {
  await fetch(`${API}/${id}`, { method: 'DELETE' });
}
