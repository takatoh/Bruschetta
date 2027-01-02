import { apiRoot } from '@/boot/ezglobals'
import { buildUrl } from './url.js'

export function buildApiUrl({ path = '', params = {} }) {
  return buildUrl({ base: apiRoot, path, params })
}
