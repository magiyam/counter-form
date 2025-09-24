import React from 'react';
import { LoginForm } from './components/auth/LoginForm';
import './App.css';
import { Counter } from './components/Counter';

export default function App() {
  return (
    <div className="app">
      <LoginForm />
      <Counter/>
    </div>
  );
}