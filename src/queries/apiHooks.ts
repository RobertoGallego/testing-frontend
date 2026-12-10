import axios from 'axios'
import { useEffect, useState } from 'react'

import { apiClient } from '@/api/client'

export type QueryParams = Record<string, string | number | boolean>

export type RequestStatus = 'idle' | 'loading' | 'success' | 'error'

export interface QueryResult<Data> {
  status: RequestStatus
  data: Data | undefined
  error: Error | undefined
}

const toError = (caught: unknown) => (caught instanceof Error ? caught : new Error(String(caught)))

export const useApiQuery = <Data>(url: string, params?: QueryParams, enabled = true) => {
  const [result, setResult] = useState<QueryResult<Data>>({
    status: enabled ? 'loading' : 'idle',
    data: undefined,
    error: undefined,
  })
  const serializedParams = JSON.stringify(params ?? {})

  useEffect(() => {
    if (!enabled) {
      return
    }

    const controller = new AbortController()
    setResult(previous => ({ ...previous, status: 'loading' }))

    apiClient
      .get<Data>(url, { params: JSON.parse(serializedParams), signal: controller.signal })
      .then(response => setResult({ status: 'success', data: response.data, error: undefined }))
      .catch((caught: unknown) => {
        if (!axios.isCancel(caught)) {
          setResult({ status: 'error', data: undefined, error: toError(caught) })
        }
      })

    return () => controller.abort()
  }, [url, serializedParams, enabled])

  return result
}

export const useApiMutation = <Payload, Response>(url: string) => {
  const [status, setStatus] = useState<RequestStatus>('idle')
  const [error, setError] = useState<Error>()

  const mutate = async (payload: Payload) => {
    setStatus('loading')
    setError(undefined)

    try {
      const response = await apiClient.post<Response>(url, payload)
      setStatus('success')
      return response.data
    } catch (caught) {
      const mutationError = toError(caught)
      setError(mutationError)
      setStatus('error')
      throw mutationError
    }
  }

  return { mutate, status, error }
}
