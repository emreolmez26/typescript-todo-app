import { configureStore } from '@reduxjs/toolkit'
import todoReducer from './todoSlice'
// değerlerimizi tutabilmek için redux kullanıyoruz daha sonra sliceımıza bağladık.
export const store = configureStore({
  reducer: {
    todo: todoReducer
  },
})


export type RootState = ReturnType<typeof store.getState>   
export type AppDispatch = typeof store.dispatch 