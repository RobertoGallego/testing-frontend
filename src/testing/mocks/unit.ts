import { snakeCasifyKeys } from '@/api/caseConverters'
import type { Unit } from '@/types'

export const MOCK_UNIT_KG: Unit = { id: 'kg', shortName: 'kg' }

export const MOCK_UNIT_PIECE: Unit = { id: 'piece', shortName: 'pc' }

export const MOCK_UNIT_CRATE: Unit = { id: 'crate', shortName: 'crt' }

export const MOCK_UNITS = [MOCK_UNIT_KG, MOCK_UNIT_PIECE, MOCK_UNIT_CRATE]

export const MOCK_API_UNITS = snakeCasifyKeys(MOCK_UNITS)
