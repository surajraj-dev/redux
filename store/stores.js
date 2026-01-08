import { configureStore } from '@reduxjs/toolkit'
import  counterReducer  from '../function/counterSlice'
export const store = configureStore({
  reducer: {counter: counterReducer,},
})

