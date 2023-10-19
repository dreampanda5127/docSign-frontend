import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
// basic
import Login from "./pages/login";
import Register from "./pages/register";
import Contact from "./pages/contact";
// // dashboard
import Layout from "./layout/layout";
import Dashbord from "./pages/dashboard";
import Profile from "./pages/profile";

// // documents
import DocumentLayout from "./layout/document_layout";
import Documents from './pages/documents';
import Document from "./pages/document";
import DocumentDetails from "./pages/document-details";
import Notfound from "./pages/404";
import ForgetPassword from "./pages/forget_password";

function App() {
  return (
    <> 
      <BrowserRouter>
        <div className="App">
          <Routes>
            {/* basic */}
            {/* <Route exact path="/" element={<Home />} /> */}
            <Route exact path="/login" element={<Login />} />
            <Route exact path="/register" element={<Register />} />
            <Route exact path="/forget-password" element={<ForgetPassword />} />
            <Route exact path="/contact" element={<Contact />} />
            {/* dashboard */}
            <Route path="/" element={<Layout />}>
              <Route exact path="/" element={<Dashbord />} />
              <Route exact path="/profile" element={<Profile />} />
            </Route> 

            {/* document */}
            <Route path="/" element={<DocumentLayout />}>
              <Route exact path="/documents" element={<Documents />} />
              <Route exact path="/documents/:id" element={<Document />} />
              <Route exact path="/documents/:id/:detail_id" element={<DocumentDetails />} />
            </Route>

            <Route path="*" element={<Notfound/>}/>

          </Routes>
        </div>
        {/* <Footer /> */}
      </BrowserRouter>
    </>
  );
}

export default App;
