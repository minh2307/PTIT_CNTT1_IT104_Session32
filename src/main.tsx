import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Profile } from "./component/Profile";
import { Provider } from "react-redux";
import store from "./redux/stores";
import { ListUser } from "./component/ListUser";
import Counter from "./component/Counter";
import Random from "./component/Ramdom";
import ChangeState from "./component/ChangeState";
import { ThemeToggle } from "./component/ThemeToggle";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./component/Regisn";
import Login from "./component/Login";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Profile />
        <ListUser />
        <Counter />
        <Random />
        <ChangeState />
        <ThemeToggle />

        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>
);
