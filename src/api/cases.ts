import { sugarClient } from './sugarClient'
import type { Case } from '../types/sugar'

export async function fetchTodayCases(userId: string): Promise<Case[]> {
  const today = new Date()
  const start = new Date(today.setHours(0, 0, 0, 0)).toISOString()
  const end = new Date(today.setHours(23, 59, 59, 999)).toISOString()

  const res = await sugarClient.get('/Cases', {
    params: {
      fields: 'id,name,status,type,priority,description,account_id,account_name,assigned_user_id,scheduled_date_c,inventory_count_c',
      'filter[0][assigned_user_id][$equals]': userId,
      'filter[0][status][$in]': '["New","Assigned","Scheduled","Pending Input"]',
      'filter[0][scheduled_date_c][$between]': `["${start}","${end}"]`,
    },
  })
  return res.data.records ?? []
}

export interface CreateCasePayload {
  caseType: string
  accountName: string
  accountId: string
  assignedUserId: string
}

export async function createCase(payload: CreateCasePayload): Promise<Case> {
  const res = await sugarClient.post('/Cases', {
    name: `${payload.caseType} — ${payload.accountName}`,
    status: 'New',
    type: 'Preventative Maintenance',
    priority: 'Medium',
    account_id: payload.accountId,
    assigned_user_id: payload.assignedUserId,
  })
  return res.data
}
