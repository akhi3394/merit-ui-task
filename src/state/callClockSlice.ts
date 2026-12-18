import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { CallPhase } from '../types/booking'

const callClockSlice = createSlice({
  name: 'callClock',
  initialState: { phase: 'later' as CallPhase },
  reducers: {
    setPhase(state, action: PayloadAction<CallPhase>) {
      state.phase = action.payload
    },
  },
})

export const callClockActions = callClockSlice.actions
export default callClockSlice.reducer
