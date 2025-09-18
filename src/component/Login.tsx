import type { RootState } from "@reduxjs/toolkit/query";
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { login } from "../redux/action/auth.actions";

const Login = () => {
  const user = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState(user.password);

  useEffect(() => {
    setEmail(user.email);
    setPassword(user.password);
  }, [user]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(login(email, password));
    alert(`Đăng nhập với Email: ${email}, Password: ${password}`);
  };

  return (
    <form
      onSubmit={handleLogin}
      style={{ border: "1px solid #ddd", padding: "20px", width: "300px" }}
    >
      <h3>Đăng nhập</h3>
      <input
        type="email"
        placeholder="Nhập email..."
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <br />
      <input
        type="password"
        placeholder="Nhập mật khẩu..."
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <br />
      <button type="submit">Đăng nhập</button>
    </form>
  );
};

export default Login;
