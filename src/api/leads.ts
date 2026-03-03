import { sugarClient } from './sugarClient'
import type { Lead } from '../types/sugar'

export async function fetchLeads(): Promise<Lead[]> {
  const res = await sugarClient.get('/Leads', {
    params: {
      fields: 'id,first_name,last_name,company,phone_work,lead_source,primary_address_street,primary_address_city,latitude_c,longitude_c,google_places_id_c',
      'filter[0][converted][$equals]': false,
      'filter[0][latitude_c][$not_empty]': true,
      max_num: 1000,
    },
  })
  return res.data.records ?? []
}

export interface CreateLeadPayload {
  businessName: string
  phone: string
  street: string
  city: string
  state: string
  placeId: string
  lat: number
  lng: number
  assignedUserId: string
}

export async function createLead(payload: CreateLeadPayload): Promise<Lead> {
  const res = await sugarClient.post('/Leads', {
    last_name: payload.businessName,
    company: payload.businessName,
    phone_work: payload.phone,
    primary_address_street: payload.street,
    primary_address_city: payload.city,
    primary_address_state: payload.state,
    lead_source: 'Door Knock',
    assigned_user_id: payload.assignedUserId,
    google_places_id_c: payload.placeId,
    latitude_c: payload.lat,
    longitude_c: payload.lng,
  })
  return res.data
}
