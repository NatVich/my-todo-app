import { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function TodoApp() {
  // Load todos from localStorage on first render
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [input, setInput] = useState('');
  
  const [nextId, setNextId] = useState(() => {
    const saved = localStorage.getItem('nextId');
    return saved ? parseInt(saved) : 1;
  });

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Save nextId to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('nextId', nextId.toString());
  }, [nextId]);

  const addTodo = () => {
    if (input.trim() === '') return;
    
    setTodos([...todos, {
      id: nextId,
      text: input,
      completed: false
    }]);
    
    setNextId(nextId + 1);
    setInput('');
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  const stats = {
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-purple-800 flex items-center justify-center p-5">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-purple-600 mb-6">
          📝 My Todo List
        </h1>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="What needs to be done?"
            className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
          />
          <button
            onClick={addTodo}
            className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors"
          >
            Add
          </button>
        </div>

        <ul className="space-y-2">
          {todos.length === 0 ? (
            <div className="text-center text-gray-400 py-10 text-lg">
              No todos yet. Add one above! 🎯
            </div>
          ) : (
            todos.map(todo => (
              <li
                key={todo.id}
                className={`flex items-center gap-3 p-4 bg-gray-50 rounded-lg transition-all hover:bg-gray-100 hover:translate-x-1 ${
                  todo.completed ? 'opacity-60' : ''
                }`}
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-5 h-5 cursor-pointer"
                />
                <span
                  className={`flex-1 text-base ${
                    todo.completed
                      ? 'line-through text-gray-400'
                      : 'text-gray-800'
                  }`}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </li>
            ))
          )}
        </ul>

        <div className="mt-5 pt-5 border-t-2 border-gray-200 text-sm text-gray-600">
          Total: {stats.total} | Active: {stats.active} | Completed: {stats.completed}
        </div>
      </div>
    </div>
  );
}