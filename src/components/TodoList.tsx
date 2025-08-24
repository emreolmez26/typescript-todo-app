import React from 'react'
import Todo from './Todo'
import { useSelector } from 'react-redux'
import type { RootState } from '../redux/store';

function TodoList() {
    // Redux store'dan todo listesini al. Bir arkadaş store un içerisinden bir slice a erişmek isterse bağlı olduğu slice ın initial stateine erişmelidir.
    const {todos} = useSelector((state: RootState) => state.todo);

  return (
    <div>
        {todos && todos.map((todo:Todo) => (
            <Todo key={todo.id} todoProps={todo} />
        ))}
    </div>
  )
}

export default TodoList