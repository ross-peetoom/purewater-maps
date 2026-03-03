import { sugarClient } from './sugarClient'
import type { Account, Opportunity } from '../types/sugar'

export async function fetchAccounts(): Promise<Account[]> {
  const res = await sugarClient.get('/Accounts', {
    params: {
      fields: 'id,name,account_type,billing_address_street,billing_address_city,billing_address_state,latitude_c,longitude_c,google_places_id_c,last_service_date_c,inventory_count_c,account_tier_c',
      'filter[0][account_type][$in]': '["Prospect","Customer","Past Customer","Partner-Customer"]',
      'filter[0][latitude_c][$not_empty]': true,
      max_num: 1000,
    },
  })
  return res.data.records ?? []
}

export async function fetchOpportunities(): Promise<Opportunity[]> {
  const res = await sugarClient.get('/Opportunities', {
    params: {
      fields: 'id,sales_stage,amount,account_id',
      'filter[0][sales_stage][$in]': '["Appointment Scheduled","Trial Pending","Trial In Progress","Paperwork In Progress","Contract Signed"]',
      max_num: 1000,
    },
  })
  return res.data.records ?? []
}
