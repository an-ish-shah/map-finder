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
    const defaultPosition: [number, number] = [51.505, -0.09]; // London

    if (!location) {
        return (
            <div style={{
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: '1rem',
                color: 'var(--text-secondary)',
                background: 'radial-gradient(ellipse at center, rgba(59, 130, 246, 0.05) 0%, transparent 70%)'
            }}>
                <div style={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    background: 'var(--bg-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid var(--border)',
                    position: 'relative'
                }}>
                    <Globe size={36} style={{ opacity: 0.5 }} />
                    <div style={{
                        position: 'absolute',
                        bottom: -4,
                        right: -4,
                        background: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
                        borderRadius: '50%',
                        width: 28,
                        height: 28,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 8px rgba(59, 130, 246, 0.4)'
                    }}>
                        <MapPin size={14} color="white" />
                    </div>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <p style={{ margin: 0, fontWeight: 500, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                        No location yet
                    </p>
                    <p style={{ margin: 0, fontSize: '0.875rem', opacity: 0.7 }}>
                        Ask about a place to see it on the map
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div style={{ height: '100%', width: '100%' }}>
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
