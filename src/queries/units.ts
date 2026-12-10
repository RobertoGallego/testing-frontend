import type { Unit } from '@/types'

import { generateQueries } from './generator'

export const { useAllEntitiesQuery: useUnitsQuery } = generateQueries<Unit>('units')
