
const API_BASE = 'https://localhost:7096'; // URL вашего бэкенда

// Интерфейс для типизации данных Todo
export interface Todo {
  Id: number;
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
  
  // Здесь позже добавьте методы для создания, обновления и удаления задач
};