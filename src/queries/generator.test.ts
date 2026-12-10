import { HttpResponse, http } from 'msw/http'
import { describe, expect, it } from 'vitest'

import { API_URL } from '@/api/client'
import { act, renderHook, server, waitFor } from '@/testing'

import { generateQueries } from './generator'

interface MockEntity {
  id: number
  displayName: string
}

const ENDPOINT = 'entities'
const MOCK_ENTITY: MockEntity = { id: 1, displayName: 'first entity' }
const MOCK_API_ENTITY = { id: 1, display_name: 'first entity' }

const { useAllEntitiesQuery, useEntityQuery, usePostEntity } = generateQueries<MockEntity>(ENDPOINT)

describe('generateQueries()', () => {
  describe('useAllEntitiesQuery()', () => {
    it('should return the entities from the endpoint, with camelCase keys', async () => {
      server.use(http.get(`${API_URL}/${ENDPOINT}`, () => HttpResponse.json([MOCK_API_ENTITY])))

      const { result } = renderHook(() => useAllEntitiesQuery())

      expect(result.current.status).toBe('loading')
      await waitFor(() => expect(result.current.status).toBe('success'))
      expect(result.current.data).toStrictEqual([MOCK_ENTITY])
    })

    it('should send the query params in snake_case', async () => {
      let receivedSearchParams = new URLSearchParams()
      server.use(
        http.get(`${API_URL}/${ENDPOINT}`, ({ request }) => {
          receivedSearchParams = new URL(request.url).searchParams
          return HttpResponse.json([])
        })
      )

      const { result } = renderHook(() => useAllEntitiesQuery({ deliveryDate: '2026-12-14' }))

      await waitFor(() => expect(result.current.status).toBe('success'))
      expect(receivedSearchParams.get('delivery_date')).toBe('2026-12-14')
    })

    it('should expose the error, when the API fails', async () => {
      server.use(http.get(`${API_URL}/${ENDPOINT}`, () => new HttpResponse(null, { status: 500 })))

      const { result } = renderHook(() => useAllEntitiesQuery())

      await waitFor(() => expect(result.current.status).toBe('error'))
      expect(result.current.data).toBeUndefined()
      expect(result.current.error).toBeInstanceOf(Error)
    })
  })

  describe('useEntityQuery()', () => {
    it('should stay idle and not call the API, given no id', () => {
      const { result } = renderHook(() => useEntityQuery())

      expect(result.current.status).toBe('idle')
    })

    it('should return the entity matching the id', async () => {
      server.use(
        http.get(`${API_URL}/${ENDPOINT}/:id`, ({ params }) =>
          HttpResponse.json({ ...MOCK_API_ENTITY, id: Number(params.id) })
        )
      )

      const { result } = renderHook(() => useEntityQuery(7))

      await waitFor(() => expect(result.current.status).toBe('success'))
      expect(result.current.data).toStrictEqual({ ...MOCK_ENTITY, id: 7 })
    })
  })

  describe('usePostEntity()', () => {
    it('should send the payload in snake_case and return the created entity in camelCase', async () => {
      let receivedBody: unknown
      server.use(
        http.post(`${API_URL}/${ENDPOINT}`, async ({ request }) => {
          receivedBody = await request.json()
          return HttpResponse.json(MOCK_API_ENTITY, { status: 201 })
        })
      )

      const { result } = renderHook(() => usePostEntity())

      let createdEntity: MockEntity | undefined
      await act(async () => {
        createdEntity = await result.current.mutate({ displayName: MOCK_ENTITY.displayName })
      })

      expect(receivedBody).toStrictEqual({ display_name: MOCK_ENTITY.displayName })
      expect(createdEntity).toStrictEqual(MOCK_ENTITY)
      expect(result.current.status).toBe('success')
    })

    it('should reject and expose the error, when the API fails', async () => {
      server.use(http.post(`${API_URL}/${ENDPOINT}`, () => new HttpResponse(null, { status: 400 })))

      const { result } = renderHook(() => usePostEntity())

      await act(async () => {
        await expect(result.current.mutate({ displayName: 'invalid' })).rejects.toThrow()
      })

      expect(result.current.status).toBe('error')
      expect(result.current.error).toBeInstanceOf(Error)
    })
  })
})
