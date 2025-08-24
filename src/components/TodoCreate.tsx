import React, { useState } from 'react'
import '../App.css'
import { useDispatch } from 'react-redux'
import { createTodo } from '../redux/todoSlice'


function TodoCreate() {
    const dispatch = useDispatch(); // Store'a erişim

    const  [newTodo,setNewTodo] = useState<string>("");

    const handleCreateTodo = () => {
        if(newTodo.trim().length==0){
            alert("Lütfen bir todo giriniz");
            return;
        }
        const payload = {
            id: Math.floor(Math.random() * 1000), // Rastgele bir id oluştur
            content: newTodo // Yeni todo içeriği
        }

        dispatch(createTodo(payload)); // Yeni todo'yu ekle 
        setNewTodo("");
    }

  return (
    <div className='todo-create'>
        <input value={newTodo} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewTodo(e.target.value)} className='todo-input' type="text" placeholder='Todo Giriniz...' />
        <button onClick={handleCreateTodo} className='todo-button'>Add Todo</button>
    </div>
  )
}

export default TodoCreate