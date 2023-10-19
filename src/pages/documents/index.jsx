import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { setPaths } from "../../actions/globalActions";
import classNames from "../../constants/classNames";
import { convert_date } from "../../helper";
import { setIsCreateDocument } from "../../actions/documentsActions";
export default function Documents ( props ) {
    const dispatch = useDispatch();
    const documents = useSelector(d => d.documents?.documents);
    const paths = [
        { label: 'Home', link: '' },
        { label: 'Documents', link: 'documents' },
    ];
    useEffect(() => {
        dispatch(setPaths(paths))
    }, []);

    function handleCreate() {
      dispatch(setIsCreateDocument(true))
    }

    return <div className="overflow-clip h-[calc(100%-70px)] max-sm:h-[calc(100%-56px)] flex flex-col justify-between">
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
                    Document Name
                  </th>
                  <th className="py-4 px-6 opacity-70 text-zinc-600 text-base font-normal">
                    Description
                  </th>
                  <th className="py-4 px-6 opacity-70 text-zinc-600 text-base font-normal">
                    Date
                  </th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {documents && documents.length == 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center py-4">You don't have any documents.</td>
                  </tr>
                ) : (
                    documents.map((d, index) => (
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
                        {d.description}
                      </td>
                      <td className={`${classNames.tdClass}`}>
                        {convert_date(d.created)}
                      </td>
                      <td className={`${classNames.tdClass}`}>
                        <Link className="rounded-md text-xs px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-300 text-white" to={`${d._id}`}>
                          View
                        </Link>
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
      <span>{ documents?.length || 0 } items</span>
      <button className="px-4 py-3 flex items-center rounded-xl bg-gradient-to-r from-blue-500 to-blue-300 text-white hover:font-bold" onClick={handleCreate}>
        Add New
      </button>
    </div>
  </div>
} 