import { APIProvider, Map } from '@vis.gl/react-google-maps'

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY

interface MapContainerProps {
  children?: React.ReactNode
}

export default function MapContainer({ children }: MapContainerProps) {
  return (
    <APIProvider apiKey={API_KEY} libraries={['places', 'drawing']}>
      <Map
        defaultCenter={{ lat: 43.65, lng: -79.38 }}
        defaultZoom={11}
        mapId="purewater-map"
        style={{ width: '100%', height: '100%' }}
        gestureHandling="greedy"
        disableDefaultUI={false}
      >
        {children}
      </Map>
    </APIProvider>
  )
}
