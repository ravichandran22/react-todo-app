import React from 'react';
import { AiFillEdit, AiFillDelete } from "react-icons/ai";

export const TodoList = ({ task, deleteTask, editTask }) => {
    return (
        <ul className='flex flex-col space-y-4 w-full'>
            {task.length === 0 ? (
                <li className='text-center text-dark-400' key="no-task">No Task Yet</li>
            ) : (
                task.map((t, index) => (
                    <li className='bg-gray-200 hover:bg-gray-300 rounded px-3 py-1 text-dark-300' key={t.id}>
                        <div className='flex justify-between items-center'>
                            <div className='text-md'>
                                <span className='text-dark-400'>{index + 1}.</span> {t.title}
                            </div>

                            <div className='flex gap-2'>
                                <button className="text-blue-500 hover:text-blue-700" onClick={() => editTask(t.id)}>
                                    <AiFillEdit size={20} />
                                </button>
                                <button className="text-red-500 hover:text-red-700" onClick={() => deleteTask(t.id, t.title)}>
                                    <AiFillDelete size={20} />
                                </button>
                            </div>
                        </div>
                    </li>
                ))
            )}
        </ul>
    )
}
