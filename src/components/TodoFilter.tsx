import React from 'react';
import styles from './TodoFilter.module.scss';

interface TodoFilterProps {
    currentFilter: 'all' | 'active' | 'completed';
    onFilterChange: (filter: 'all' | 'active' | 'completed') => void;
    todos: Array<{ isComplete: boolean }>;
}

export const TodoFilter: React.FC<TodoFilterProps> = ({
    currentFilter,
    onFilterChange,
    todos
}) => {
    const activeCount = todos.filter(todo => !todo.isComplete).length;
    const completedCount = todos.filter(todo => todo.isComplete).length;

    return (
        <div className={styles.filterContainer}>

            {/* Кнопки фильтрации */}
            <div className={styles['filters-block']}>
                <button
                    className={currentFilter === 'all' ? styles.active : ''}
                    onClick={() => onFilterChange('all')}
                >
                    All {todos.length}
                </button>
                <button
                    className={currentFilter === 'active' ? styles.active : ''}
                    onClick={() => onFilterChange('active')}
                >
                    Active {activeCount}
                </button>
                <button
                    className={currentFilter === 'completed' ? styles.active : ''}
                    onClick={() => onFilterChange('completed')}
                >
                    Completed {completedCount}
                </button>
            </div>
        </div>
    );
};