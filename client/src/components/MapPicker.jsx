import { useEffect, useRef, useState, useCallback } from 'react';
import 'leaflet/dist/leaflet.css';

const DEFAULT_CENTER = [33.6844, 73.0479]; // Islamabad fallback

export default function MapPicker({ isOpen, onClose, onConfirm, title, color = '#f59e0b' }) {
  const containerRef = useRef(null);
  const mapRef       = useRef(null);   // Leaflet map instance
  const markerRef    = useRef(null);   // Leaflet marker instance

  const [address,    setAddress]    = useState('');
  const [position,   setPosition]   = useState(null);
  const [loading,    setLoading]    = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);

  /* ── Reverse geocode ─────────────────────────────────── */
  const geocode = useCallback(async (lat, lng) => {
    setLoading(true);
    try {
      const res  = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&accept-language=en`
      );
      const data = await res.json();
      const a    = data.address || {};
      const parts = [
        a.house_number,
        a.road || a.pedestrian || a.path,
        a.neighbourhood || a.suburb,
        a.city || a.town || a.village || a.county,
        a.country,
      ].filter(Boolean);
      return parts.length ? parts.join(', ') : data.display_name;
    } catch {
      return `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
    } finally {
      setLoading(false);
    }
  }, []);

  /* ── Place / move the marker ─────────────────────────── */
  const placePin = useCallback(async (lat, lng, map) => {
    const L = (await import('leaflet')).default;

    const icon = L.divIcon({
      className: '',
      html: `<div style="position:relative;width:24px;height:24px">
        <div style="width:24px;height:24px;border-radius:50%;background:${color};
          border:3px solid #fff;box-shadow:0 3px 12px rgba(0,0,0,.35);position:relative;z-index:2"></div>
        <div style="position:absolute;top:0;left:0;width:24px;height:24px;border-radius:50%;
          background:${color};opacity:.35;animation:mapPulse 1.8s ease-out infinite"></div>
      </div>`,
      iconSize:   [24, 24],
      iconAnchor: [12, 12],
    });

    if (markerRef.current) {
      markerRef.current.setLatLng([lat, lng]);
      markerRef.current.setIcon(icon);
    } else {
      markerRef.current = L.marker([lat, lng], { icon }).addTo(map);
    }

    setPosition([lat, lng]);
    const addr = await geocode(lat, lng);
    setAddress(addr);
  }, [color, geocode]);

  /* ── Init map when modal opens ───────────────────────── */
  useEffect(() => {
    if (!isOpen) return;

    setAddress('');
    setPosition(null);

    // Wait for the DOM node to be painted
    const timer = setTimeout(async () => {
      if (!containerRef.current) return;

      // Destroy previous instance if any
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        markerRef.current = null;
      }

      const L = (await import('leaflet')).default;

      const map = L.map(containerRef.current, {
        center:      DEFAULT_CENTER,
        zoom:        13,
        zoomControl: true,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://openstreetmap.org">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map);

      map.on('click', (e) => placePin(e.latlng.lat, e.latlng.lng, map));

      mapRef.current = map;
    }, 80);

    return () => {
      clearTimeout(timer);
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current  = null;
        markerRef.current = null;
      }
    };
  }, [isOpen, placePin]);

  /* ── GPS ─────────────────────────────────────────────── */
  const handleGPS = () => {
    if (!navigator.geolocation) return alert('Geolocation not supported.');
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async ({ coords: { latitude: lat, longitude: lng } }) => {
        if (mapRef.current) {
          mapRef.current.flyTo([lat, lng], 16, { duration: 1.4 });
          await placePin(lat, lng, mapRef.current);
        }
        setGpsLoading(false);
      },
      () => {
        setGpsLoading(false);
        alert('Could not get your location. Please tap the map instead.');
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  /* ── Confirm ─────────────────────────────────────────── */
  const handleConfirm = () => {
    if (address && position) {
      onConfirm(address, position);
      onClose();
    }
  };

  /* ── Escape key ──────────────────────────────────────── */
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="map-overlay" onClick={onClose}>
      <div className="map-modal" onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="map-modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '.85rem' }}>
            <div className="map-modal-icon" style={{ background: color + '22', fontSize: '1.3rem' }}>
              📍
            </div>
            <div>
              <div className="map-modal-title">{title}</div>
              <div className="map-modal-sub">Tap anywhere on the map to drop a pin</div>
            </div>
          </div>
          <button className="map-close-btn" onClick={onClose}>✕</button>
        </div>

        {/* Map canvas */}
        <div className="map-body" style={{ position: 'relative' }}>
          <div ref={containerRef} style={{ height: 420, width: '100%' }} />

          {/* GPS button */}
          <button
            className="map-gps-btn"
            onClick={handleGPS}
            disabled={gpsLoading}
            title="Use my location"
          >
            {gpsLoading ? '⏳' : '🎯'}
          </button>

          {/* Hint */}
          {!position && (
            <div className="map-hint">👆 Tap the map to select a location</div>
          )}
        </div>

        {/* Footer */}
        <div className="map-modal-footer">
          <div className="map-addr-row">
            <span className="map-addr-dot" style={{ background: color }} />
            <span className="map-addr-text">
              {loading
                ? <em style={{ color: 'var(--gray)' }}>Finding address…</em>
                : address
                  || <span style={{ color: 'var(--gray-light)' }}>No location selected yet</span>
              }
            </span>
          </div>
          <button
            className="btn btn-primary"
            onClick={handleConfirm}
            disabled={!address || loading}
            style={{ flexShrink: 0, minWidth: 130 }}
          >
            {loading ? 'Loading…' : 'Confirm →'}
          </button>
        </div>
      </div>
    </div>
  );
}
