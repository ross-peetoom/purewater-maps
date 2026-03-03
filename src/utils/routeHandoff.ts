export function buildGoogleMapsRouteUrl(addresses: string[]): string {
  const encoded = addresses.map(encodeURIComponent)
  const destination = encoded.pop()
  const waypoints = encoded.join('/')
  const base = 'https://www.google.com/maps/dir/'
  return waypoints ? `${base}${waypoints}/${destination}` : `${base}${destination}`
}
