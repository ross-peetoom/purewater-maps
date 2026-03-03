export interface SugarUser {
  id: string
  full_name: string
  roles: { name: string }[]
}

export type AccountType = 'Customer' | 'Prospect' | 'Past Customer' | 'Partner-Customer'
export type AccountTier = 'Tier 1' | 'Tier 2' | 'Tier 3' | 'Tier 4'

export interface Account {
  id: string
  name: string
  account_type: AccountType
  billing_address_street: string
  billing_address_city: string
  billing_address_state: string
  latitude_c: string
  longitude_c: string
  google_places_id_c: string
  last_service_date_c: string
  inventory_count_c: number
  account_tier_c: AccountTier
}

export interface Opportunity {
  id: string
  sales_stage: string
  amount: number
  account_id: string
}

export interface Lead {
  id: string
  first_name: string
  last_name: string
  company: string
  phone_work: string
  lead_source: string
  primary_address_street: string
  primary_address_city: string
  latitude_c: string
  longitude_c: string
  google_places_id_c: string
}

export interface Case {
  id: string
  name: string
  status: string
  type: string
  priority: string
  description: string
  account_id: string
  account_name: string
  assigned_user_id: string
  scheduled_date_c: string
  inventory_count_c: number
}

export interface Meeting {
  id: string
  name: string
  type: string
  status: string
  date_start: string
  parent_type: string
  parent_id: string
  parent_name: string
}

export type UserRole = 'service' | 'sales' | 'unknown'
