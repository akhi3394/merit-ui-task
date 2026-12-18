import type { CallKind } from '../types/booking'

export const formatRupees = (amount: number) => '₹' + amount.toLocaleString('en-IN')

export const getCallKindLabel = (kind: CallKind) => (kind === 'video' ? 'Video' : 'Voice')
