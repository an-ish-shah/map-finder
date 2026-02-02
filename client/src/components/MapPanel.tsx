import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import type { LocationData } from '../types';
import L from 'leaflet';
import { MapPin, Globe } from 'lucide-react';

// Fix for default marker icon in Leaflet + Vite
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapPanelProps {
    location?: LocationData;
}

const MapUpdater = ({ location }: { location: LocationData }) => {
    const map = useMap();
    useEffect(() => {
        map.flyTo([location.lat, location.lng], location.zoom || 13);
    }, [location, map]);
    return null;
};

const MapPanel = ({ location }: MapPanelProps) => {
    if (!location) {
        return (
            <div className="h-full flex items-center justify-center flex-col gap-4 text-muted-foreground bg-gradient-radial from-primary/5 to-transparent">
                <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center border border-border relative">
                    <Globe size={36} className="opacity-50" />
                    <div className="absolute -bottom-1 -right-1 bg-primary rounded-full w-7 h-7 flex items-center justify-center shadow-lg">
                        <MapPin size={14} className="text-primary-foreground" />
                    </div>
                </div>
                <div className="text-center">
                    <p className="m-0 font-medium text-foreground mb-1">
                        No location yet
                    </p>
                    <p className="m-0 text-sm opacity-70">
                        Ask about a place to see it on the map
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full w-full">
            <MapContainer center={[location.lat, location.lng]} zoom={13} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[location.lat, location.lng]}>
                    <Popup>{location.name}</Popup>
                </Marker>
                <MapUpdater location={location} />
            </MapContainer>
        </div>
    );
};

export default MapPanel;
