import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { Provider } from "react-redux";
import './index.css'
// import { ThemeProvider } from "@material-tailwind/react";
import store from './store/index.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
      {/* <ThemeProvider> */}
        <Provider store={store}>
            <App />
        </Provider>
      {/* </ThemeProvider> */}
  </React.StrictMode>,
)
