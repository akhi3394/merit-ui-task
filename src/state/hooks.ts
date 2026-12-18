import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from './store'
import { appActions } from './appSlice'
import { callClockActions } from './callClockSlice'
import type { Profile, SignInMethod, SiteTheme } from '../types/appState'

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()

export function useStore() {
  const state = useAppSelector((root) => root.app)
  const dispatch = useAppDispatch()

  return {
    state,
    accountExists: (email: string) => !!state.accounts[email.trim().toLowerCase()],
    checkPassword: (email: string, password: string) => state.accounts[email.trim().toLowerCase()]?.password === password,
    createAccount: (email: string, password: string) => dispatch(appActions.createAccount({ email, password })),
    signIn: (identifier: string, method: SignInMethod) => dispatch(appActions.signIn({ identifier, method })),
    hasProfile: (identifier: string) => !!state.users[identifier]?.profile,
    signOut: () => dispatch(appActions.signOut()),
    saveProfile: (profile: Profile) => dispatch(appActions.saveProfile(profile)),
    isUsernameTaken: (username: string) => state.takenUsernames.includes(username.trim().toLowerCase()),
    saveTheme: (theme: SiteTheme) => dispatch(appActions.saveTheme(theme)),
    setBookingsSetup: (done: boolean) => dispatch(appActions.setBookingsSetup(done)),
  }
}

export function useCallPhase() {
  const phase = useAppSelector((root) => root.callClock.phase)
  const dispatch = useAppDispatch()
  return { phase, setPhase: (nextPhase: RootState['callClock']['phase']) => dispatch(callClockActions.setPhase(nextPhase)) }
}
