import TYPES from "../actions/types";


// Initial State
const initialState = {
  user: null,
};
  
// Reducer
const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.SETAUTH:
      return {
        ...state,
        user: action.payload,
      };
    default:
      return state;
  }
};

export default userReducer;