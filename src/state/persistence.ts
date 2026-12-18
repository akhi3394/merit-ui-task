import type { AppState } from '../types/appState'

const STORAGE_KEY = 'creators-app-state-v1'

export const SEED_STATE: AppState = {
  accounts: { 'aanya@example.com': { password: 'Creator@123' } },
  takenUsernames: ['admin', 'creators', 'maya', 'mayachen', 'support'],
  users: {},
  session: null,
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return SEED_STATE
    const saved = JSON.parse(raw) as Partial<AppState>
    return {
      ...SEED_STATE,
      ...saved,
      accounts: { ...SEED_STATE.accounts, ...saved.accounts },
    }
  } catch {
    return SEED_STATE
  }
}

export function saveState(state: AppState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Storage can be unavailable in private browsing; keep the in-memory app usable.
  }
}
