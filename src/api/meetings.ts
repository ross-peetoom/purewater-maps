import { sugarClient } from './sugarClient'
import type { Meeting } from '../types/sugar'

export async function fetchTodayMeetings(userId: string): Promise<Meeting[]> {
  const today = new Date()
  const start = new Date(today.setHours(0, 0, 0, 0)).toISOString()
  const end = new Date(today.setHours(23, 59, 59, 999)).toISOString()

  const res = await sugarClient.get('/Meetings', {
    params: {
      fields: 'id,name,type,status,date_start,parent_type,parent_id,parent_name',
      'filter[0][assigned_user_id][$equals]': userId,
      'filter[0][type][$equals]': 'Appointment',
      'filter[0][date_start][$between]': `["${start}","${end}"]`,
    },
  })
  return res.data.records ?? []
}

export interface DoorKnockPayload {
  name: string
  parentType: 'Leads' | 'Accounts'
  parentId: string
  outcome: string
  assignedUserId: string
}

export async function logDoorKnock(payload: DoorKnockPayload): Promise<Meeting> {
  const now = new Date()
  const end = new Date(now.getTime() + 15 * 60 * 1000)
  const res = await sugarClient.post('/Meetings', {
    name: `Door Knock — ${payload.name}`,
    type: 'Door Knock',
    status: 'Held',
    date_start: now.toISOString(),
    date_end: end.toISOString(),
    parent_type: payload.parentType,
    parent_id: payload.parentId,
    assigned_user_id: payload.assignedUserId,
    description: payload.outcome,
  })
  return res.data
}

export interface AppointmentPayload {
  name: string
  parentType: 'Leads' | 'Accounts'
  parentId: string
  dateStart: string
  assignedUserId: string
}

export async function scheduleAppointment(payload: AppointmentPayload): Promise<Meeting> {
  const start = new Date(payload.dateStart)
  const end = new Date(start.getTime() + 30 * 60 * 1000)
  const res = await sugarClient.post('/Meetings', {
    name: `Appointment — ${payload.name}`,
    type: 'Appointment',
    status: 'Planned',
    date_start: start.toISOString(),
    date_end: end.toISOString(),
    parent_type: payload.parentType,
    parent_id: payload.parentId,
    assigned_user_id: payload.assignedUserId,
  })
  return res.data
}
