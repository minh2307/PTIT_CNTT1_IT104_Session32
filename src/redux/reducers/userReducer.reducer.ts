import { REGISTER_USER, type UserPayload } from "../action/userActions.action";

interface UserState {
  email: string;
  password: string;
}

const initialState: UserState = {
  email: "",
  password: "",
};

const userReducer = (
  state: UserState = initialState,
  action: { type: string; payload: UserPayload }
) => {
  switch (action.type) {
    case REGISTER_USER:
      return {
        ...state,
        email: action.payload.email,
        password: action.payload.password,
      };
    default:
      return state;
  }
};

export default userReducer;
