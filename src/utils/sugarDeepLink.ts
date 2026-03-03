const BASE_URL = import.meta.env.VITE_SUGAR_BASE_URL

type SugarModule = 'Leads' | 'Accounts' | 'Cases'

export function buildSugarLink(module: SugarModule, id: string): string {
  return `${BASE_URL}/index.php?module=${module}&action=DetailView&record=${id}`
}
