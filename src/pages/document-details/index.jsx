import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { Dialog } from "@material-tailwind/react";
import { useForm } from "react-hook-form";

import { setPaths } from "../../actions/globalActions";
import classNames from "../../constants/classNames";
import { convert_date } from "../../helper";
import Details from "./details";
import { addVersion } from "../../actions/documentsActions";

export default function DocumentDetails(props) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const dispatch = useDispatch();
  const params = useParams();
  const document_id = params.id;
  const document = useSelector((d) =>
    d.documents?.documents?.find((f) => f._id == document_id)
  );
  const file_id = params.detail_id;
  const file = useSelector((d) =>
    d.documents?.files?.find((f) => f._id == file_id)
  );
  const versions = useSelector((d) =>
    d.documents?.versions?.filter((f) => f.file_id == file_id)
  );

  useEffect(() => {
    const paths = [
      { label: "Home", link: "" },
      { label: "Documents", link: "documents" },
      { label: document?.title, link: `documents/${document?._id}` },
      { label: file?.title, link: `documents/${document?._id}/${file?._id}` },
    ];
    dispatch(setPaths(paths));
  }, [params]);

  const [toggle, setToggle] = useState(false);

  // upload version
  const [isOpen, setIsOpen] = useState(false);
  function handleOpen() {
    setIsOpen(!isOpen)
  }
  const onSubmit = (data) => {
    console.log(data);
    var req = {
      _id: new Date().getTime(),
      file_id,
      ...data,
      created: new Date()
    }
    dispatch(addVersion(req));
    handleOpen();
    reset({
      title: "",
      description: "",
      file: null
    })
  }

  return (<div className="overflow-clip h-[calc(100%-72px)] max-sm:h-[calc(100%-56px)] flex flex-col justify-between relative">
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
                        <label htmlFor={`checkbox-table`} className="sr-only">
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
                    <th></th>
                    <th></th>
                    <th></th>
                  </tr>
                </thead>

                <tbody>
                  {versions && versions.length == 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-4">This document doesn't contain any versions.</td>
                    </tr>
                  ) : (
                    versions.map((d, index) => (
                      <tr
                        key={index}
                        className="hover:bg-gray-100 even:bg-gray-200 overflow-visible"
                      >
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
                        <td className={`${classNames.tdClass}`}><span className="cursor-pointer hover:text-cyan-500" onClick={() => setToggle(true)}>{d.title}</span></td>
                        <td className={`${classNames.tdClass}`}>
                          {convert_date(d.created)}
                        </td>
                        <td className={`${classNames.tdClass}`}>
                          <label className="rounded-md text-xs px-3 py-1 bg-gradient-to-r from-blue-500 to-blue-300 text-white">
                            Version
                          </label>
                        </td>
												<td className={`${classNames.tdClass}`}>
                          <label className="rounded-md text-xs px-3 py-1 bg-gradient-to-r from-blue-500 to-blue-300 text-white">
                            User
                          </label>
                        </td>
												<td className={`${classNames.tdClass} overflow-visible`}>
                          <select className={`rounded-md text-xs px-3 py-1 bg-gradient-to-r from-blue-500 to-blue-300 text-white`}>
														<option className="text-black hover:bg-gray-300 py-2 border border-cyan-700">Select</option>
														<option className="text-black hover:bg-gray-300 py-2 border border-cyan-700">Picture</option>
														<option className="text-black hover:bg-gray-300 py-2 border border-cyan-700">Signature</option>
													</select>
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
        <span>{ versions?.length } items</span>
        <button className="px-4 py-3 flex items-center rounded-xl bg-gradient-to-r from-blue-500 to-blue-300 text-white hover:font-bold" onClick={handleOpen}>
          Add New
        </button>
      </div>

			{/* comments history */}
        {
          toggle &&
          <div className={`absolute top-0 right-0 w-[340px] max-sm:w-full bg-gray-100 h-full px-4 py-4 z-20 overflow-y-auto rounded-s-xl transition-all ${ toggle ? 'translate-x-0': ' translate-x-full' }`}>
            <button className="absolute top-0 right-0 p-3" onClick={() => setToggle(false)}>
              <img src={`/icons/times.png`}/>
            </button>
            <Details/>
          </div>
        }
			{/* comments history */}


      <Dialog
        open={ isOpen }
        size="sm"
        handler={ handleOpen }
      >
        <div className="px-6 max-sm:px-4 py-4">
          <h1 className="text-center text-4xl max-sm:text-2xl">Upload New Version</h1>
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
            <div className="mb-6">
              <label>File</label>
              <div className="relative">
                <input type="file" className="w-full px-3 py-2 rounded-md border"
                { ...register('file', 
                  { 
                      required: 'File is required',  
                  } 
                  )
                }
                />
                {
                  errors.file && (
                    <div className="text-sm text-red-400 absolute top-full mt-0">{ errors.file.message?.toString() }</div>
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
