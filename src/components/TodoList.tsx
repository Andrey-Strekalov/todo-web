import React, { useEffect, useState } from 'react';
import { Todo, todoApi } from '../services/todoApi';
import styles from './TodoList.module.scss';

export const TodoList: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Для новой задачи
  const [newTask, setNewTask] = useState<string>("");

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
  }, []);

  const handleAddTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    try {
      const created = await todoApi.create({
        Id: 0,
        content: newTask,
        isComplete: false,
      });
      setTodos([...todos, created]);
      setNewTask("");
    } catch (err) {
      console.error("Ошибка при добавлении задачи:", err);
      setError("Не удалось добавить задачу");
    }
  };

  if (loading) return <div>Загрузка задач...</div>;
  if (error) return <div>Ошибка: {error}</div>;

  return (
    <div className={styles['todo-list']}>
      {/* Форма */}
      <form onSubmit={handleAddTodo} className={styles.todoForm}>
        <input
          type="text"
          placeholder="Введите новую задачу..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button type="submit">Добавить</button>
      </form>

      {/* Список */}
      {todos.length === 0 ? (
        <p>Задач пока нет</p>
      ) : (
        <ul>
          {todos.map(todo => (
            <li
              key={todo.Id}
              className={todo.isComplete ? styles.todoComplete : styles.todoPending}
            >
              <span>{todo.content}</span>
              <span className="status">
                {todo.isComplete ? '✅ Выполнено' : '⏳ В процессе'}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
