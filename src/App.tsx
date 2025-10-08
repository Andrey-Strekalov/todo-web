import React from 'react';
import { TodoList } from './components/TodoList';
import './App.scss';

function App() {
  return (
     <div className="App">
      <header className="App-header">
        <h1>Менеджер задач</h1>
      </header>
      <main >
        <TodoList />
      </main>
    </div>
  );
}

export default App;
