import React, { useEffect, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { Dialog } from "@material-tailwind/react";
import { useForm } from "react-hook-form";

import Navbar from "./navbar";
import Sidebar from "./sidebar";
import Main from "./main"
import { ReactComponent as FileIcon } from "../assets/icons/file.svg";
import { convert_date } from "../helper";
import Navigation from "./navigation";
import { addDocument, setIsCreateDocument } from "../actions/documentsActions";




export default function DocumentLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  

  const user = useSelector(u => u.user?.user);
  const [toggle, setToggle] = useState(false);
  const isCreateDocument = useSelector(d => d.documents?.isCreateDocument);
  const documents = useSelector(d => d.documents?.documents);

  const paths = useSelector(d => d.global?.paths);

  useEffect(() => {
    if(!user) {
      navigate('/login');
    }
  }, [])

  function handleOpen() {
    dispatch(setIsCreateDocument(!isCreateDocument));
  }

  const onSubmit = (data) => {
    console.log(data);
    var req = {
      _id: new Date().getTime(),
      ...data,
      created: new Date()
    }
    dispatch(addDocument(req));
    handleOpen();
    reset({
      title: "",
      description: ""
    })
  }

  return (<div>
    {/* navbar */}
    <Navbar onToggle={ () => setToggle(!toggle) }/>
    {/* sidebar */}
    <Sidebar open={ toggle }>
      <div className="pt-6">
        <div>
          <div className={`flex justify-start gap-6 text-white hover:bg-white hover:bg-opacity-20 px-6 py-4 cursor-pointer items-center`} onClick={ handleOpen }>
              <FileIcon className={`w-[35px] h-[35px]`}/> 
              <h2 className={`text-2xl`}>
                Create
              </h2>
            </div>
        </div>
        {
          documents?.map((d, index) => 
            <NavLink key={index} onClick={ () => setToggle(false) } className={ ({ isActive }) => isActive ? `flex justify-start gap-6 text-white bg-white bg-opacity-30 hover:bg-white hover:bg-opacity-20 px-6 py-4 cursor-pointer`: `flex justify-start gap-6 text-white hover:bg-white hover:bg-opacity-20 px-6 py-4 cursor-pointer` } to={ `/documents/${d._id}` }>
              <FileIcon className={`w-[35px] h-[35px]`}/> 
              <div>
                <h2 className={`text-2xl`}>{ d.title }</h2>
                <div className={`text-xs mt-1`}> { convert_date(d.created) } </div>
              </div>
            </NavLink>
          )

        }
      </div>
    </Sidebar>
    {/* main */}
    <Main className={ `h-full overflow-clip` }>
      { paths && paths.length > 0 && <Navigation/> }
      
      <Outlet /> {/* This will render nested routes */}
    </Main>

    {/* create document modal */}

    <Dialog
      open={ isCreateDocument }
      size="sm"
      handler={ handleOpen }
    >
      <div className="px-6 max-sm:px-4 py-4">
        <h1 className="text-center text-4xl max-sm:text-2xl">Create Document</h1>
        <form className="mt-4" onSubmit={ handleSubmit(onSubmit) }>
          <div className="mb-6">
            <label>Title</label>
            <div className="relative">
              <input 
                className="w-full px-3 py-2 rounded-md border" 
                placeholder="Please input title"
                { ...register('title', 
                  { 
                      required: 'Title is required',  
                  } 
                  )
                }
                />
              {
                errors.title && (
                  <div className="text-sm text-red-400 absolute top-full mt-0">{ errors.title.message?.toString() }</div>
                )
              }
            </div>
          </div>
          <div className="mb-6">
            <label>Description</label>
            <div className="relative">
              <textarea 
                className="w-full px-3 py-2 rounded-md border" 
                rows={5} 
                placeholder="Please input description"
                { ...register('description', 
                  { 
                      required: 'Description is required',  
                  } 
                  )
                }
                ></textarea>
              {
                errors.description && (
                  <div className="text-sm text-red-400 absolute top-full mt-0">{ errors.description.message?.toString() }</div>
                )
              }
            </div>
          </div>
          <div>
            <button type="submit" className="px-3 w-full py-2 rounded-xl bg-cyan-500 hover:bg-cyan-300 text-white font-bold">Create</button>
          </div>

        </form>
      </div>
    </Dialog>

  </div>
);
}
