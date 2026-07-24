import React, { useEffect, useState } from 'react';
import { Todo, todoApi } from '../services/todoApi';
import styles from './TodoList.module.scss';
import { TodoFilter } from './TodoFilter';

export const TodoList: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  // Загрузка фильтра из localStorage при инициализации
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>(() => {
    const savedFilter = localStorage.getItem('todoFilter');
    return (savedFilter as 'all' | 'active' | 'completed') || 'all';
  });

  // Для новой задачи
  const [newTask, setNewTask] = useState<string>("");

  useEffect(() => {
    localStorage.setItem('todoFilter', filter);
  }, [filter]);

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

  const handleToggleStatus = async (id: number) => {
    try {
      const updatedTodo = await todoApi.toggleStatus(id);
      // Обновляем задачу в состоянии
      setTodos(todos.map(todo =>
        todo.id === id ? updatedTodo : todo
      ));
    } catch (error) {
      console.error("Ошибка при изменении статуса:", error);
      setError("Не удалось изменить статус задачи");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const wasDeleted = await todoApi.delete(id);

      if (wasDeleted) {
        // Удаляем задачу из состояния
        setTodos(todos.filter(todo => todo.id !== id));
      } else {
        console.log("Задача не найдена, возможно уже удалена");
        // Можно обновить список, чтобы убрать несуществующие задачи
        const updatedTodos = await todoApi.getAll();
        setTodos(updatedTodos);
      }
    } catch (error) {
      console.error("Ошибка удаления:", error);
      setError("Не удалось удалить задачу");
    }
  }

  const handleDeleteCompleted = async () => {
    if (!window.confirm('Удалить все выполненные задачи?')) {
      return;
    }

    try {
      const result = await todoApi.deleteCompleted();

      // Обновляем состояние - убираем выполненные задачи
      setTodos(prevTodos => prevTodos.filter(todo => !todo.isComplete));

      // Показываем уведомление
      alert(result.message);

    } catch (error) {
      console.error('Ошибка при удалении выполненных задач:', error);
      setError('Не удалось удалить выполненные задачи');
    }
  };

  // Функция фильтрации задач
  const getFilteredTodos = (): Todo[] => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.isComplete);
      case 'completed':
        return todos.filter(todo => todo.isComplete);
      case 'all':
      default:
        return todos;
    }
  };

  const filteredTodos = getFilteredTodos();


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
      <TodoFilter
        currentFilter={filter}
        onFilterChange={setFilter}
        todos={todos}
        onDeleteCompleted={handleDeleteCompleted}
      />

      {filteredTodos.length === 0 ? (
        <p className={styles.emptyMessage}>
          {filter === 'all' && 'Задач пока нет'}
          {filter === 'active' && 'Нет активных задач'}
          {filter === 'completed' && 'Нет выполненных задач'}
        </p>
      ) : (
        <ul className={styles.todoItems}>
          {filteredTodos.map(todo => (
            <li key={todo.id} className={styles.todoItem}>

              <div className={todo.isComplete ? styles.todoComplete : styles.todoPending}>
                <input
                  type="checkbox"
                  checked={todo.isComplete}
                  onChange={() => handleToggleStatus(todo.id)}

                />
                {todo.content}
              </div>
              <button onClick={() => handleDelete(todo.id)}>Удалить</button>
            </li>
          ))}
        </ul>
      )}


    </div>
  );
};
