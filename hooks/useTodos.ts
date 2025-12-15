import { useState,useEffect } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage'

export interface Todo
{

    id: string;
    text: string;
    completed:boolean;
}

const STORAGE_KEY = '@my_todo-list';

export function useTodo()
{
    const [todos, setTodos] = useState<Todo[]>([]);

 useEffect(() => {
    const loadData = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) setTodos(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to load todos", e);
      }
    };
    loadData();
  }, []);

  // Save data automatically when 'todos' changes
  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
      } catch (e) {
        console.error("Failed to save todos", e);
      }
    };
    saveData();
  }, [todos]);

  const addTodo = (text: string) => {
    if (!text.trim()) return;
    const newTodo = { id: Date.now().toString(), text: text.trim(), completed: false };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  return { todos, addTodo, toggleTodo, deleteTodo };
}