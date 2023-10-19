import React, { useEffect, useState } from "react";

import { Dialog } from "@material-tailwind/react";
import { useForm } from "react-hook-form";

import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setPaths } from "../../actions/globalActions";
import classNames from "../../constants/classNames";
import { convert_date } from "../../helper";
import { addFile } from "../../actions/documentsActions";

export default function Document(props) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const dispatch = useDispatch();
  const params = useParams();
  const document_id = params.id;
  const document = useSelector((d) =>
    d.documents?.documents?.find((f) => f._id == document_id)
  );
  const files = useSelector((d) =>
    d.documents?.files?.filter((f) => f.document_id == document_id)
  );

  useEffect(() => {
    const paths = [
      { label: "Home", link: "" },
      { label: "Documents", link: "documents" },
      { label: document.title, link: `documents/${document._id}` },
    ];
    dispatch(setPaths(paths));
  }, [params]);

  // add file
  const [isOpen, setIsOpen] = useState(false);
  function handleOpen() {
    setIsOpen(!isOpen)
  }
  const onSubmit = (data) => {
    console.log(data);
    var req = {
      _id: new Date().getTime(),
      document_id,
      ...data,
      created: new Date()
    }
    dispatch(addFile(req));
    handleOpen();
    reset({
      title: "",
      description: ""
    })
  }

  return (
    <div className="overflow-clip h-[calc(100%-70px)] max-sm:h-[calc(100%-56px)] flex flex-col justify-between">
      <div className="px-8 max-sm:px-4 py-6 max-sm:py-4 overflow-x-auto overflow-y-auto h-[100%]">
        <div className="overflow-x-auto sm:rounded-lg">
          <div className="min-w-full align-middle">
            <div className="overflow-auto">
              <table className="min-w-full table-fixed whitespace-nowrap">
                <thead className="text-left bg-cyan-300">
                  <tr>
                    <th className="p-4 w-4">
                      <div className="flex items-center">
                        <input
                          id={`checkbox-table`}
                          type="radio"
                          className="w-4 h-4 text-blue-600 bg-gray-100 rounded border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                        />
                        <label
                          htmlFor={`checkbox-table`}
                          className="sr-only"
                        >
                          checkbox
                        </label>
                      </div>
                    </th>
                    <th className="py-4 px-6 opacity-70 text-zinc-600 text-base font-normal">
                      File Name
                    </th>
                    <th className="py-4 px-6 opacity-70 text-zinc-600 text-base font-normal">
                      Date
                    </th>
                    <th className="py-4 px-6 opacity-70 text-zinc-600 text-base font-normal">
                      Versions
                    </th>
                    <th></th>
                  </tr>
                </thead>

                <tbody>
                  {files && files.length == 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center py-4">This document doesn't contain any files.</td>
                    </tr>
                  ) : (
                    files.map((d, index) => (
                      <tr key={index} className="hover:bg-gray-100 even:bg-gray-200">
                        <td className={`p-4 w-4`}>
                          <div className="flex items-center">
                            <input
                              id={`checkbox-table-${index}`}
                              type="radio"
                              className="w-4 h-4 text-blue-600 bg-gray-100 rounded border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                            />
                            <label
                              htmlFor={`checkbox-table-${index}`}
                              className="sr-only"
                            >
                              checkbox
                            </label>
                          </div>
                        </td>
                        <td className={`${classNames.tdClass}`}>
                            <Link className="" to={`${d._id}`}>
                                {d.title}
                            </Link>
                        </td>
                        <td className={`${classNames.tdClass}`}>
                          {convert_date(d.created)}
                        </td>
                        <td className={`${classNames.tdClass}`}>4 versions</td>
                        <td className={`${classNames.tdClass}`}>
                          <button className="rounded-md text-xs px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-300 text-white">
                            Invite
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <div className="px-8 max-sm:px-4 py-6 max-sm:py-2 flex justify-between items-center">
        <span>{files?.length || 0} items</span>
        <button className="px-4 py-3 flex items-center rounded-xl bg-gradient-to-r from-blue-500 to-blue-300 text-white hover:font-bold"  onClick={ handleOpen }>
          Add New
        </button>
      </div>

      <Dialog
        open={ isOpen }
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
