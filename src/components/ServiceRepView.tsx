import MapContainer from './map/MapContainer'

export default function ServiceRepView() {
  return (
    <div className="w-screen h-screen flex">
      <div className="flex-1 relative">
        <MapContainer />
      </div>
    </div>
  )
}
