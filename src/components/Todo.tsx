import React from 'react'
import { IoMdRemoveCircleOutline } from "react-icons/io";
import { FaCheck } from "react-icons/fa";
import { FaRegEdit } from "react-icons/fa";
import type { Todo } from '../types/Types';
import { useDispatch } from 'react-redux'
import { removeTodo } from '../redux/todoSlice';
import { useState } from 'react';
import { updateTodo } from '../redux/todoSlice';


function Todo({ todoProps }: { todoProps: Todo }) {

    const dispatch = useDispatch();

    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [editedContent, setEditedContent] = useState<string>(todoProps.content);

    const handleRemoveTodo = () => {
        dispatch(removeTodo(todoProps.id));
    }

    const handleUpdateTodo = () => {
        dispatch(updateTodo({ id: todoProps.id, content: editedContent })); // güncellenmiş içeriği gönder reduxa. dispatch redux actionu tetikler
        setIsEditing(false);
    }

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px', borderBottom: '1px solid #eee', flexDirection: 'row' }}>
        <div>
            {isEditing ? <input type="text" value={editedContent} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditedContent(e.target.value)} /> : todoProps.content}
        </div>
        <div>
          <IoMdRemoveCircleOutline onClick={handleRemoveTodo} className='icons' />
          {isEditing ?  (
            <FaCheck className='icons' onClick={handleUpdateTodo} />
          ) : (
            <FaRegEdit className='icons' onClick={() => setIsEditing(true)} />
          )}
        </div>

    </div>
  )
}

export default Todo

