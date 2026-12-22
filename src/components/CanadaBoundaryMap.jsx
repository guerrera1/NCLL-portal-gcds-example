import { useEffect, useRef, useState } from 'react';
import { GcdsNotice } from '@gcds-core/components-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { getValidCoordinates } from '../utils/licenceArea.js';

const CANADA_BOUNDS = [[41.7, -141.0], [83.2, -52.5]];
const DEFAULT_TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const DEFAULT_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>';
const TILE_URL = import.meta.env.VITE_OSM_TILE_URL || DEFAULT_TILE_URL;
const TILE_ATTRIBUTION = import.meta.env.VITE_OSM_TILE_ATTRIBUTION || DEFAULT_ATTRIBUTION;

function setInitialView(map, coordinates) {
  if (coordinates.length === 0) {
    map.fitBounds(CANADA_BOUNDS, { padding: [16, 16], maxZoom: 3 });
    return;
  }

  const latLngs = coordinates.map((point) => [point.lat, point.lng]);

  if (latLngs.length === 1) {
    map.setView(latLngs[0], 9);
    return;
  }

  map.fitBounds(L.latLngBounds(latLngs), { padding: [24, 24], maxZoom: 9 });
}

export default function CanadaBoundaryMap({
  coordinates,
  onCoordinatesChange,
  drawingEnabled = true,
  className = '',
  descriptionId,
}) {
  const mapElement = useRef(null);
  const mapRef = useRef(null);
  const boundaryLayerRef = useRef(null);
  const coordinatesRef = useRef(coordinates);
  const changeCoordinatesRef = useRef(onCoordinatesChange);
  const [tileError, setTileError] = useState(false);

  useEffect(() => {
    coordinatesRef.current = coordinates;
    changeCoordinatesRef.current = onCoordinatesChange;
  }, [coordinates, onCoordinatesChange]);

  useEffect(() => {
    if (!mapElement.current) return undefined;

    const map = L.map(mapElement.current, {
      minZoom: 3,
      maxZoom: 19,
      attributionControl: true,
      keyboard: true,
      zoomControl: true,
    });

    setInitialView(map, getValidCoordinates(coordinatesRef.current));

    const tileLayer = L.tileLayer(TILE_URL, {
      minZoom: 3,
      maxZoom: 19,
      noWrap: true,
      attribution: TILE_ATTRIBUTION,
    });
    tileLayer.on('tileerror', () => setTileError(true));
    tileLayer.addTo(map);

    const boundaryLayer = L.layerGroup().addTo(map);
    mapRef.current = map;
    boundaryLayerRef.current = boundaryLayer;

    function addVertex(event) {
      const currentCoordinates = coordinatesRef.current || [];
      const hasEnteredCoordinate = currentCoordinates.some(
        (point) => point.lat !== '' || point.lng !== '',
      );
      const existingCoordinates = hasEnteredCoordinate ? currentCoordinates : [];
      const point = {
        lat: Number(event.latlng.lat.toFixed(6)),
        lng: Number(event.latlng.lng.toFixed(6)),
      };

      changeCoordinatesRef.current?.([...existingCoordinates, point]);
    }

    if (drawingEnabled) map.on('click', addVertex);

    return () => {
      map.off('click', addVertex);
      map.remove();
      mapRef.current = null;
      boundaryLayerRef.current = null;
    };
  }, [drawingEnabled]);

  useEffect(() => {
    const boundaryLayer = boundaryLayerRef.current;
    if (!boundaryLayer || !mapRef.current) return;

    const validCoordinates = getValidCoordinates(coordinates);
    const latLngs = validCoordinates.map((point) => [point.lat, point.lng]);
    boundaryLayer.clearLayers();

    if (latLngs.length >= 3) {
      L.polygon(latLngs, {
        color: '#005ea8',
        fillColor: '#1d70b8',
        fillOpacity: 0.2,
        weight: 3,
        interactive: false,
      }).addTo(boundaryLayer);
    } else if (latLngs.length === 2) {
      L.polyline(latLngs, {
        color: '#005ea8',
        weight: 3,
        interactive: false,
      }).addTo(boundaryLayer);
    }

    validCoordinates.forEach((point, index) => {
      L.circleMarker([point.lat, point.lng], {
        color: '#005ea8',
        fillColor: '#ffffff',
        fillOpacity: 1,
        radius: 5,
        weight: 2,
        interactive: false,
      })
        .bindTooltip(String(index + 1), { permanent: true, direction: 'top' })
        .addTo(boundaryLayer);
    });
  }, [coordinates]);

  return (
    <div className={`boundary-map d-grid gap-300 ${className}`}>
      <div
        ref={mapElement}
        className="boundary-map-canvas"
        role="region"
        aria-label="Map of Canada for the sample boundary"
        aria-describedby={descriptionId}
      />
      {tileError && (
        <GcdsNotice
          noticeRole="warning"
          noticeTitle="Some map tiles could not be loaded"
          noticeTitleTag="h3"
        >
          The coordinate fields remain available to define or edit the boundary without the
          basemap.
        </GcdsNotice>
      )}
    </div>
  );
}
