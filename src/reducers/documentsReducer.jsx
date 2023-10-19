import TYPES from "../actions/types";


// Initial State
const initialState = {
  isCreateDocument: false,
  documents: [
    
  ],
  files: [
    
  ],
  versions: [
    
  ]
};
  
// Reducer
const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case TYPES.SETISCREATEDOCUMENT:
      return {
        ...state,
        isCreateDocument: action.payload,
      };
    case TYPES.ADDDOCUMENT:
      return {
        ...state,
        documents: [...state.documents, action.payload]
      }
    case TYPES.ADDFILE:
      return {
        ...state,
        files: [...state.files, action.payload]
      }
    case TYPES.ADDVERSION:
      return {
        ...state,
        versions: [...state.versions, action.payload]
      }
    default:
      return state;
  }
};

export default userReducer;