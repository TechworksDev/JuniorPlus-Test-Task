<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { getNotes, createNote, updateNote, deleteNote, type Note } from './api';

const notes = ref<Note[]>([]);
const title = ref('');
const body = ref('');
const error = ref('');
const editingId = ref<number | null>(null);

async function loadNotes() {
  notes.value = await getNotes();
}

function startEdit(note: Note) {
  editingId.value = note.id;
  title.value = note.title;
  body.value = note.body ?? '';
  error.value = '';
}

function cancelEdit() {
  editingId.value = null;
  title.value = '';
  body.value = '';
}

async function submitForm() {
  error.value = '';
  const input = { title: title.value, body: body.value };
  try {
    if (editingId.value === null) {
      await createNote(input);
    } else {
      await updateNote(editingId.value, input);
    }
    cancelEdit();
    await loadNotes();
  } catch (e) {
    error.value = (e as Error).message;
  }
}

async function removeNote(id: number) {
  await deleteNote(id);
  if (editingId.value === id) cancelEdit();
  await loadNotes();
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString('ru-RU');
}

onMounted(loadNotes);
</script>

<template>
  <main>
    <h1>Заметки</h1>

    <form @submit.prevent="submitForm">
      <input v-model="title" placeholder="Заголовок" />
      <textarea v-model="body" placeholder="Текст заметки"></textarea>
      <div class="form-actions">
        <button type="submit">{{ editingId === null ? 'Добавить' : 'Сохранить' }}</button>
        <button v-if="editingId !== null" type="button" @click="cancelEdit">Отмена</button>
      </div>
    </form>
    <p v-if="error" class="error">{{ error }}</p>

    <ul>
      <li v-if="notes.length === 0" class="empty">Пока нет заметок</li>
      <li v-for="note in notes" :key="note.id">
        <div class="content">
          <strong>{{ note.title }}</strong>
          <p v-if="note.body">{{ note.body }}</p>
          <small v-if="note.updated_at !== note.created_at" class="date">
            Изменено: {{ formatDate(note.updated_at) }}
          </small>
          <small v-else class="date">Создано: {{ formatDate(note.created_at) }}</small>
        </div>
        <div class="actions">
          <button @click="startEdit(note)">Изменить</button>
          <button @click="removeNote(note.id)">Удалить</button>
        </div>
      </li>
    </ul>
  </main>
</template>

<style scoped>
main {
  max-width: 600px;
  margin: 40px auto;
  padding: 0 16px;
  font-family: system-ui, sans-serif;
}
form {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
}
input,
textarea {
  padding: 8px;
  font: inherit;
  border: 1px solid #ccc;
  border-radius: 4px;
}
.form-actions {
  display: flex;
  gap: 8px;
}
button {
  padding: 6px 12px;
  cursor: pointer;
}
ul {
  list-style: none;
  padding: 0;
}
li {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 12px;
  margin-bottom: 8px;
}
.content {
  min-width: 0; 
  overflow-wrap: anywhere;
}
.actions {
  display: flex;
  gap: 6px;
  flex-shrink: 0;
}
.date {
  color: #888;
  font-size: 12px;
}
.error {
  color: #c00;
}
.empty {
  color: #888;
  border: none;
}
</style>
