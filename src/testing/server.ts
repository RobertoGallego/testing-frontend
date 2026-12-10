import { HttpResponse, http } from 'msw/http'
import { setupServer } from 'msw/node'

import { API_URL } from '@/api/client'

import { MOCK_API_ORDERS, MOCK_API_UNITS } from './mocks'

export const server = setupServer(
  http.get(`${API_URL}/units`, () => HttpResponse.json(MOCK_API_UNITS)),
  http.get(`${API_URL}/orders`, () => HttpResponse.json(MOCK_API_ORDERS))
)
