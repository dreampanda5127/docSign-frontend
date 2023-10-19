import { combineReducers } from 'redux';
import globalReducer from './globalReducer';
import userReducer from './userReducer';
import documentsReducer from './documentsReducer';
const rootReducer = combineReducers({
    global: globalReducer,
    user: userReducer,
    documents: documentsReducer
  });
  
  export default rootReducer;