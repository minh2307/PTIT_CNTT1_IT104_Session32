import { TOGGLE_THEME } from "../action/themeToggle.actions";

const initialState = "light";

const themeToggleReducer = (state = initialState, action) => {
  switch (action.type) {
    case TOGGLE_THEME:
      return state === "light" ? "dark" : "light";
    default:
      return state;
  }
};

export default themeToggleReducer;
