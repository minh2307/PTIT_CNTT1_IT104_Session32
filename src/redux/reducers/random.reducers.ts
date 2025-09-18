import { RANDOM } from "../consttant/type";

type ActionTypes = {
  type: string;
  payload: number;
};

const randomReducer = (state = [], action: ActionTypes) => {
  switch (action.type) {
    case RANDOM:
      return [...state, action.payload];

    default:
      return state;
  }
};

export default randomReducer;
