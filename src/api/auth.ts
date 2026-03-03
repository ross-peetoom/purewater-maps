import axios from 'axios'
import { sugarClient } from './sugarClient'
import type { SugarUser, UserRole } from '../types/sugar'

const BASE_URL = import.meta.env.VITE_SUGAR_BASE_URL

export async function login(username: string, password: string): Promise<void> {
  const res = await axios.post(`${BASE_URL}/oauth2/token`, {
    grant_type: 'password',
    client_id: 'sugar',
    client_secret: '',
    username,
    password,
    platform: 'base',
  })
  sessionStorage.setItem('access_token', res.data.access_token)
  sessionStorage.setItem('refresh_token', res.data.refresh_token)
}

export async function getMe(): Promise<{ user: SugarUser; role: UserRole }> {
  const res = await sugarClient.get('/me?fields=id,full_name,roles')
  const user: SugarUser = res.data
  const roleName = user.roles?.[0]?.name ?? ''
  const role: UserRole =
    roleName === 'Service' ? 'service' : roleName === 'Sales' ? 'sales' : 'unknown'
  return { user, role }
}

export function logout(): void {
  sessionStorage.clear()
}
