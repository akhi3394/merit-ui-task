import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { AppState, Profile, Session, SignInMethod, SiteTheme } from '../types/appState'
import { loadState } from './persistence'
import { DEFAULT_THEME } from './theme'

const DEMO_EMAIL = 'aanya@example.com'
const DEMO_PROFILE: Profile = { firstName: 'Aanya', lastName: 'Kapoor', username: 'aanya', photo: null }

const normalizeEmail = (email: string) => email.trim().toLowerCase()

const initialState = loadState()

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    createAccount(state, action: PayloadAction<{ email: string; password: string }>) {
      const { email, password } = action.payload
      state.accounts[normalizeEmail(email)] = { password }
    },
    signIn(state, action: PayloadAction<{ identifier: string; method: SignInMethod }>) {
      const { identifier, method } = action.payload
      const returning = state.session?.identifier === identifier ? state.session : state.users[identifier]
      state.session = returning ?? {
        identifier,
        method,
        profile: identifier === DEMO_EMAIL ? DEMO_PROFILE : null,
        theme: DEFAULT_THEME,
        bookingsSetup: false,
      }
    },
    signOut(state) {
      state.session = null
    },
    saveProfile(state, action: PayloadAction<Profile>) {
      updateSession(state, (session) => ({ ...session, profile: action.payload }))
    },
    saveTheme(state, action: PayloadAction<SiteTheme>) {
      updateSession(state, (session) => ({ ...session, theme: action.payload }))
    },
    setBookingsSetup(state, action: PayloadAction<boolean>) {
      updateSession(state, (session) => ({ ...session, bookingsSetup: action.payload }))
    },
  },
})

function updateSession(state: AppState, update: (session: Session) => Session) {
  if (!state.session) return
  const session = update(state.session)
  state.session = session
  state.users[session.identifier] = session
}

export const appActions = appSlice.actions
export default appSlice.reducer
