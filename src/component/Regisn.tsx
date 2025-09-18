import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { registerUser } from "../redux/action/userActions.action";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(registerUser({ email, password }));
    navigate("/login");
  };

  return (
    <form
      onSubmit={handleRegister}
      style={{ border: "1px solid #ddd", padding: "20px", width: "300px" }}
    >
      <h3>Đăng ký</h3>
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
      <button type="submit">Đăng ký</button>
    </form>
  );
};

export default Register;
