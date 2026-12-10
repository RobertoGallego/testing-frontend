import { type QueryParams, useApiMutation, useApiQuery } from './apiHooks'

export const generateQueries = <Entity extends { id: number | string }, Payload = Omit<Entity, 'id'>>(
  endpoint: string
) => ({
  useAllEntitiesQuery: (params?: QueryParams) => useApiQuery<Entity[]>(endpoint, params),
  useEntityQuery: (id?: Entity['id']) =>
    useApiQuery<Entity>(`${endpoint}/${id}`, undefined, id !== undefined),
  usePostEntity: () => useApiMutation<Payload, Entity>(endpoint),
})
