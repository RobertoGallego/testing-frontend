import axios from 'axios'

import { camelizeKeys, snakeCasifyKeys } from './caseConverters'

export const API_URL = '/api'

export const apiClient = axios.create({ baseURL: API_URL })

apiClient.interceptors.request.use(config => ({
  ...config,
  data: config.data && snakeCasifyKeys(config.data),
  params: config.params && snakeCasifyKeys(config.params),
}))

apiClient.interceptors.response.use(response => ({
  ...response,
  data: camelizeKeys(response.data),
}))
