// frontend/src/components/TodoList.tsx
import React, { useEffect, useState } from 'react';
import { Todo, todoApi } from '../services/todoApi';
import styles from './TodoList.module.scss';


export const TodoList: React.FC = () => {
  // Состояние для хранения списка задач
  const [todos, setTodos] = useState<Todo[]>([]);
  // Состояние для индикатора загрузки
  const [loading, setLoading] = useState<boolean>(true);
  // Состояние для хранения ошибок
  const [error, setError] = useState<string | null>(null);

  // Эффект для загрузки данных при монтировании компонента
  useEffect(() => {
    const loadTodos = async () => {
      try {
        setLoading(true);
        const data = await todoApi.getAll();
        setTodos(data);
      } catch (err) {
        setError('Не удалось загрузить задачи');
        console.error('Ошибка загрузки:', err);
      } finally {
        setLoading(false);
      }
    };

    loadTodos();
  }, []); // Пустой массив зависимостей = выполнить только при монтировании

  // Отображение состояния загрузки
  if (loading) {
    return <div>Загрузка задач...</div>;
  }

  // Отображение ошибки
  if (error) {
    return <div>Ошибка: {error}</div>;
  }

  // Отображение списка задач
  return (
    <div className={styles['todo-list']}>
      {todos.length === 0 ? (
        <p>Задач пока нет</p>
      ) : (
        <ul>
          {todos.map(todo => (
            <li key={todo.Id} className={todo.isComplete ? styles.todoComplete : ''}>
              {todo.content} - {todo.isComplete ? '✅ Выполнено' : '⏳ В процессе'}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};