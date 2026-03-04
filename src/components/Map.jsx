import React, { useEffect, useState } from "react";
import styles from "./Map.module.css";
import { useNavigate } from "react-router-dom";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useCities } from "../contexts/CitiesContext";
import L from "leaflet";
import useGeolocation from "../hooks/useGeolocation";
import Button from "./Button";
import useUrlSearchParams from "../hooks/useUrlSearchParams";


export default function Map() {
  const [mapPosition, setMapPosition] = useState([40, 0]);
  const { cities } = useCities();
  const {
    isLoading: isLoadingGeo,
    position: GeoPosition,
    getPosition,
  } = useGeolocation();

  const [mapLat, mapLng] = useUrlSearchParams();
  useEffect(
    function () {
      if (mapLat && mapLng) setMapPosition([mapLat, mapLng]);
    },
    [mapLat, mapLng]
  );

  useEffect(
    function () {
      if (GeoPosition) setMapPosition([GeoPosition.lat, GeoPosition.lng]);
    },
    [GeoPosition]
  );

  return (
    <div className={styles.mapContainer}>
     
      {!GeoPosition && (
        <Button type="position" onClick={getPosition}>
          {isLoadingGeo ? "Loading..." : "Use your position"}
        </Button>
      )}
      <MapContainer
        center={mapPosition}
        zoom={6}
        scrollWheelZoom={true}
        className={styles.map}
      >
        <TileLayer
          attribution={`&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors`}
          url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
        />
        {cities.map((city) => (
          <Marker
            position={
              // mapPosition
              [city.position.lat, city.position.lng]
            }
            key={city.id}
          >
            <Popup>
              <span>{city.emoji}</span>
              <span>{city.cityName}</span>
            </Popup>
          </Marker>
        ))}
        <ChangePosition position={mapPosition} />
        <DetectClick />
      </MapContainer>
    </div>
  );
}

function ChangePosition({ position }) {
  const map = useMap();
  map.flyTo(position);
  return null;
}
function DetectClick() {
  const navigate = useNavigate();
  useMapEvents({
    click: (e) => navigate(`form?lat=${e.latlng.lat}&lng=${e.latlng.lng}`),
  });
}

/* 
import React, { useEffect, useState } from "react";
import styles from "./Map.module.css";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useCities } from "../contexts/CitiesContext";
import useGeolocation from "../hooks/useGeolocation";
import Button from "./Button";

export default function Map() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { cities } = useCities();
  const { isLoading: isLoadingGeo, position: GeoPosition, getPosition } =
    useGeolocation();

  const [mapPosition, setMapPosition] = useState([40, 0]);
  const [clickedPosition, setClickedPosition] = useState(null);
  const [placeName, setPlaceName] = useState("");

  const mapLat = Number(searchParams.get("lat"));
  const mapLng = Number(searchParams.get("lng"));

  // لما نضغط على ماركر مدينة → نتحرك لنفس مكانها
  function handleMarkerClick(city) {
    setMapPosition([city.position.lat, city.position.lng]);
  }

  // لو URL فيه lat/lng → نتحرك ليهم
  useEffect(() => {
    if (mapLat && mapLng) setMapPosition([mapLat, mapLng]);
  }, [mapLat, mapLng]);

  // لو استخدم الموقع الجغرافي الحقيقي → نتحرك ليه
  useEffect(() => {
    if (GeoPosition) setMapPosition([GeoPosition.lat, GeoPosition.lng]);
  }, [GeoPosition]);

  // دالة ترجّع اسم المكان من الإحداثيات (Reverse Geocoding)
  async function getPlaceName(lat, lng) {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
      );
      const data = await res.json();
      if (data.display_name) setPlaceName(data.display_name);
      else setPlaceName("Unknown location");
    } catch (err) {
      setPlaceName("Error fetching location");
    }
  }

  function DetectClick() {
    useMapEvents({
      async click(e) {
        const { lat, lng } = e.latlng;
        setClickedPosition([lat, lng]);
        setMapPosition([lat, lng]);
        await getPlaceName(lat, lng);
        // نضيف الاسم والإحداثيات في الـ URL
        navigate(`form?lat=${lat}&lng=${lng}&name=${encodeURIComponent(placeName)}`);
      },
    });
    return null;
  }

  return (
    <div className={styles.mapContainer}>
      {!GeoPosition && (
        <Button type="position" onClick={getPosition}>
          {isLoadingGeo ? "Loading..." : "Use your position"}
        </Button>
      )}

      <MapContainer
        center={mapPosition}
        zoom={6}
        scrollWheelZoom={true}
        className={styles.map}
      >
        <TileLayer
          attribution={`&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>`}
          url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
        />

       
        {cities.map((city) => (
          <Marker
            key={city.id}
            position={[city.position.lat, city.position.lng]}
            eventHandlers={{ click: () => handleMarkerClick(city) }}
          >
            <Popup>
              <span>{city.emoji}</span> {city.cityName}
            </Popup>
          </Marker>
        ))}

      
        {clickedPosition && (
          <Marker position={clickedPosition}>
            <Popup>
              <strong>{placeName || "Loading place name..."}</strong>
            </Popup>
          </Marker>
        )}

        <ChangePosition position={mapPosition} />
        <DetectClick />
      </MapContainer>
    </div>
  );
}

function ChangePosition({ position }) {
  const map = useMap();
  map.setView(position);
  return null;
}

*/
