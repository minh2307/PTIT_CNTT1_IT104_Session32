import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../redux/action/themeToggle.actions";

export const ThemeToggle = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state: any) => state.themeToggle);

  return (
    <div
      style={{
        background: theme === "light" ? "#fff" : "#000",
        color: theme === "light" ? "#000" : "#fff",
        padding: "10px",
      }}
    >
      <label>
        <input
          type="checkbox"
          checked={theme === "dark"}
          onChange={() => dispatch(toggleTheme())}
        />
        {theme === "light" ? "Sáng" : "Tối"}
      </label>
    </div>
  );
};
