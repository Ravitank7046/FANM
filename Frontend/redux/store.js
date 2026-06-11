import { configureStore } from '@reduxjs/toolkit'
import { reducer as notificationsReducer } from 'reapop'
import { UserSlice } from './slice/user.slice'

export const store = configureStore({
  reducer: {
    UserSlice: UserSlice.reducer,
    notifications: notificationsReducer(), // reapop ke liye (function call zaroori)
  },
})
