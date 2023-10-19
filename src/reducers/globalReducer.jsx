import TYPES from "../actions/types";

// Initial State
const initialState = {
  paths: [],
};
  
// Reducer
const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.SETPATHS:
      return {
        ...state,
        paths: action.payload,
      };
    default:
      return state;
  }
};

export default userReducer;