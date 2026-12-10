export type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue }

type KeyConverter = (key: string) => string

const toCamelCase: KeyConverter = key =>
  key.replace(/_([a-z0-9])/g, (_, character: string) => character.toUpperCase())

const toSnakeCase: KeyConverter = key =>
  key.replace(/[A-Z]/g, character => `_${character.toLowerCase()}`)

const convertKeys = (value: unknown, convertKey: KeyConverter): JsonValue => {
  if (Array.isArray(value)) {
    return value.map(item => convertKeys(item, convertKey))
  }

  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, nested]) => [convertKey(key), convertKeys(nested, convertKey)])
    )
  }

  return value as JsonValue
}

export const camelizeKeys = <T>(value: unknown) => convertKeys(value, toCamelCase) as T

export const snakeCasifyKeys = (value: unknown) => convertKeys(value, toSnakeCase)
