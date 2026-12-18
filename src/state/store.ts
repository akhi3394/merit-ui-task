import { configureStore } from '@reduxjs/toolkit'
import appReducer from './appSlice'
import callClockReducer from './callClockSlice'
import { saveState } from './persistence'

export const store = configureStore({
  reducer: {
    app: appReducer,
    callClock: callClockReducer,
  },
})

store.subscribe(() => saveState(store.getState().app))

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
