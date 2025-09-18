import { CHANGE_COMPANY } from "../action/changeState.action";

const initialState = "Rikkei Academy";

const changeStateReducer = (state = initialState, action) => {
  switch (action.type) {
    case CHANGE_COMPANY:
      return "RikkeiSoft";
    default:
      return state;
  }
};

export default changeStateReducer;
