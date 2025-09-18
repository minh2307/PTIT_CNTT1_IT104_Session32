import { combineReducers } from "redux";
import profileReducer from "./profile.reducer";
import listUserReducer from "./listUser.reduce";
import countReducer from "./counter.reducers";
import changeStateReducer from "./changeState";
import themeToggleReducer from "./toggleTheme";
import userReducer from "./userReducer.reducer";
import authReducer from "./auth.reducer";

const reducers = combineReducers({
  profile: profileReducer,
  listUser: listUserReducer,
  counter: countReducer,
  changeState: changeStateReducer,
  themeToggle: themeToggleReducer,
  user: userReducer,
  auth: authReducer,
});

export default reducers;
