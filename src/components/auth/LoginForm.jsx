import React, { useState } from "react";
import "./LoginForm.css";

export const LoginForm = () => {
  // student@gmail.com
  // student123
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="login-outer">
      <div className="login-card">
        <h2 className="login-title">Вход</h2>

        <form className="login-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="login-btn" type="submit">
            Войти
          </button>
        </form>

        <div className="login-info">
          Email: {email}
          <br />
          Password: {password}
        </div>
      </div>
    </div>
  );
};
