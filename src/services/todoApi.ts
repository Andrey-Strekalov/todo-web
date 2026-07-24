import { error } from "console";


const API_BASE = 'https://localhost:7096'; // URL вашего бэкенда

// Интерфейс для типизации данных Todo
export interface Todo {
  id: number;
  content: string;
  isComplete: boolean;
}

// Объект с методами для работы с API
export const todoApi = {
  // Метод для получения всех задач
  async getAll(): Promise<Todo[]> {
    const response = await fetch(`${API_BASE}/api/todoitems`);

    if (!response.ok) {
      throw new Error('Ошибка при получении задач');
    }

    return await response.json();
  },

  async create(todo: Omit<Todo, "id">): Promise<Todo> {
    const response = await fetch(`${API_BASE}/api/todoitems`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(todo),
    });
    if (!response.ok) throw new Error("Ошибка при добавлении задачи");
    return await response.json();
  },

  async delete(id: number): Promise<boolean> {
    const response = await fetch(`${API_BASE}/api/todoitems/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });

    if (response.status === 404) {
      // Задача не найдена - это не ошибка, просто возвращаем false
      return false;
    }

    if (!response.ok) {
      throw new Error("Ошибка при удалении задачи");
    }

    return true; // Успешное удаление
  },

  async deleteCompleted(): Promise<{ message: string; deletedCount: number }> {
    const response = await fetch(`${API_BASE}/api/todoItems/completed`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'aplication/json' },
    });

    if (!response.ok) {
      throw new Error('Ошибка при удалении выполненных задач')
    }
    return await response.json();
  },

  // Метод для переключения статуса задачи
  async toggleStatus(id: number): Promise<Todo> {
    const response = await fetch(`${API_BASE}/api/todoitems/${id}/toggle-status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      throw new Error("Ошибка при изменении статуса задачи");
    }

    return await response.json();
  }


  // Здесь позже добавьте методы для создания, обновления и удаления задач
};