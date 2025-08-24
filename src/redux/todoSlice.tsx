import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type {  Todo, TodoInitialState } from '../types/Types'

const initialState: TodoInitialState = {
    todos: [] // içindeki todoyu boş bir array olarak başlatıyorum
}

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        createTodo: (state:TodoInitialState, action: PayloadAction<Todo>) => {
            state.todos = [...state.todos, action.payload] // stateimin içindeki önceki todoslarım ve yeni eklediğim todoyu ekle
        },
        removeTodo: (state:TodoInitialState, action: PayloadAction<number>) => {
            state.todos = [...state.todos.filter((todo:Todo) => todo.id !== action.payload)]
        },
        updateTodo: (state:TodoInitialState, action: PayloadAction<{ id: number; content: string }>) => {
            const todo = state.todos.find((todo:Todo) => todo.id === action.payload.id)
            if (todo) {
                todo.content = action.payload.content
            }
        }
    }
})

export const {createTodo,removeTodo,updateTodo} = todoSlice.actions
export default todoSlice.reducer