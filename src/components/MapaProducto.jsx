
import { useEffect, useState, useRef } from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import L from "leaflet";

import MarkerClusterGroup from "react-leaflet-cluster";

import "leaflet/dist/leaflet.css";
import "react-leaflet-cluster/dist/assets/MarkerCluster.css";
import "react-leaflet-cluster/dist/assets/MarkerCluster.Default.css";

import axios from "axios";


/* Marcador normal de Cruz Blanca */

const iconoCruzBlanca = L.icon({
  iconUrl: "/CBMarcador.png",
  iconSize: [48, 48],
  iconAnchor: [24, 48],
  popupAnchor: [0, -45],
});


/* Marcador destacado de la tienda más cercana */

const iconoTiendaCercana = L.divIcon({
  className: "marcador-tienda-cercana",
  html: `
    <div class="marcador-cercano-contenedor">
      <div class="marcador-cercano-halo"></div>

      <div class="marcador-cercano-logo">
        <img src="/CBMarcador.png" alt="Cruz Blanca" />
      </div>

      <div class="marcador-cercano-etiqueta">
        MÁS CERCANA
      </div>
    </div>
  `,
  iconSize: [100, 90],
  iconAnchor: [50, 65],
  popupAnchor: [0, -65],
});


/* Icono de ubicación del usuario */

const iconoUsuario = L.divIcon({
  className: "ubicacion-usuario",
  html: `
    <div style="
      width: 20px;
      height: 20px;
      background: #0d6efd;
      border: 4px solid white;
      border-radius: 50%;
      box-shadow: 0 0 8px rgba(0,0,0,0.5);
    "></div>
  `,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});


/* Componente para controlar el mapa */

function CentrarMapa({ tienda }) {

  const map = useMap();

  // Centrar en la tienda más cercana
  useEffect(() => {

    if (tienda) {

      map.flyTo(
        [
          tienda.latitud,
          tienda.longitud
        ],
        16,
        {
          duration: 1.5
        }
      );

    }

  }, [tienda, map]);


  // Actualizar dimensiones de Leaflet
  useEffect(() => {

    const actualizarMapa = () => {
      map.invalidateSize();
    };

    const temporizador = setTimeout(actualizarMapa, 300);

    return () => clearTimeout(temporizador);

  }, [map]);


  return null;
}


function MapaProducto() {

  const [ubicaciones, setUbicaciones] = useState([]);

  const [miUbicacion, setMiUbicacion] = useState(null);

  const [tiendaCercana, setTiendaCercana] = useState(null);

  const [buscando, setBuscando] = useState(false);


  /* Pantalla completa */

  const mapaRef = useRef(null);

  const [pantallaCompleta, setPantallaCompleta] = useState(false);


  function alternarPantallaCompleta() {

    if (!document.fullscreenElement) {

      mapaRef.current?.requestFullscreen();

    } else {

      document.exitFullscreen();

    }

  }


  // Detectar entrada y salida de pantalla completa
  useEffect(() => {

    function actualizarPantalla() {

      setPantallaCompleta(
        document.fullscreenElement === mapaRef.current
      );

    }

    document.addEventListener(
      "fullscreenchange",
      actualizarPantalla
    );

    return () => {

      document.removeEventListener(
        "fullscreenchange",
        actualizarPantalla
      );

    };

  }, []);


  /* Obtener ubicaciones desde Railway */

  useEffect(() => {

    axios
      .get("https://cruzblanca-backend-production.up.railway.app/ubicaciones")

      .then((res) => {

        setUbicaciones(res.data);

      })

      .catch((error) => {

        console.log(error);

      });

  }, []);


  /* Calcular distancia entre dos coordenadas */

  function calcularDistancia(lat1, lon1, lat2, lon2) {

    const R = 6371;

    const dLat =
      ((lat2 - lat1) * Math.PI) / 180;

    const dLon =
      ((lon2 - lon1) * Math.PI) / 180;

    const a =

      Math.sin(dLat / 2) *
      Math.sin(dLat / 2)

      +

      Math.cos(
        (lat1 * Math.PI) / 180
      )

      *

      Math.cos(
        (lat1 * Math.PI) / 180
      )

      *

      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

    const c =
      2 *
      Math.atan2(
        Math.sqrt(a),
        Math.sqrt(1 - a)
      );

    return R * c;

  }


  /* Buscar tienda más cercana */

  function buscarTiendaCercana() {

    if (ubicaciones.length === 0) {

      alert("No hay tiendas registradas.");

      return;

    }

    if (!navigator.geolocation) {

      alert(
        "Tu navegador no permite obtener tu ubicación."
      );

      return;

    }

    setBuscando(true);

    navigator.geolocation.getCurrentPosition(

      (position) => {

        const lat =
          position.coords.latitude;

        const lon =
          position.coords.longitude;


        setMiUbicacion({

          latitud: lat,
          longitud: lon,

        });


        let tiendaMasCercana = null;

        let menorDistancia = Infinity;


        ubicaciones.forEach((ubicacion) => {

          const distancia =
            calcularDistancia(

              lat,
              lon,

              Number(ubicacion.latitud),
              Number(ubicacion.longitud)

            );


          if (distancia < menorDistancia) {

            menorDistancia = distancia;

            tiendaMasCercana = {

              ...ubicacion,

              distancia,

            };

          }

        });


        setTiendaCercana(tiendaMasCercana);

        setBuscando(false);

      },

      (error) => {

        console.log(error);

        setBuscando(false);

        if (error.code === 1) {

          alert(
            "Necesitamos permiso para conocer tu ubicación."
          );

        } else {

          alert(
            "No se pudo obtener tu ubicación."
          );

        }

      },

      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }

    );

  }


  return (

    <div
      ref={mapaRef}
      className={`contenedor-mapa ${
        pantallaCompleta ? "mapa-pantalla-completa" : ""
      }`}
    >

      {/* Botón de pantalla completa */}

      <button
        className="btn btn-dark boton-pantalla-completa"
        onClick={alternarPantallaCompleta}
        title={
          pantallaCompleta
            ? "Salir de pantalla completa"
            : "Pantalla completa"
        }
      >

        <i className={`bi ${
          pantallaCompleta
            ? "bi-fullscreen-exit"
            : "bi-fullscreen"
        }`}></i>

        <span className="ms-2">
          {pantallaCompleta ? "Salir" : "Pantalla completa"}
        </span>

      </button>


      {/* Botón para encontrar tienda */}

      {!tiendaCercana && (

        <div className="d-flex justify-content-center mb-3">

          <button
            className="btn btn-primary"
            onClick={buscarTiendaCercana}
            disabled={buscando}
          >

            <i className="bi bi-geo-alt-fill me-2"></i>

            {buscando
              ? "Buscando..."
              : "Encontrar tienda más cercana"
            }

          </button>

        </div>

      )}


      {/* Resultado de búsqueda */}

      {tiendaCercana && (

        <div className="alert alert-success text-center mb-2">

          <strong>

            <i className="bi bi-shop me-2"></i>

            Tienda más cercana:

          </strong>

          <br />

          {tiendaCercana.nombre}

          <br />

          <small>

            Aproximadamente{" "}

            {tiendaCercana.distancia.toFixed(2)}

            {" "}km de distancia

          </small>

        </div>

      )}


      {/* Mapa */}

      <MapContainer

        center={[
          -9.19,
          -75.02
        ]}

        zoom={5}

        style={{

          height: "450px",

          width: "100%",

          borderRadius: "20px",

        }}

      >

        <TileLayer

          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"

        />


        {/* Centrar automáticamente */}

        <CentrarMapa
          tienda={tiendaCercana}
        />


        {/* Ubicación del usuario */}

        {miUbicacion && (

          <Marker

            position={[

              miUbicacion.latitud,

              miUbicacion.longitud

            ]}

            icon={iconoUsuario}

          >

            <Popup>

              <strong>
                Tu ubicación
              </strong>

            </Popup>

          </Marker>

        )}


        {/* Agrupación de tiendas */}

        <MarkerClusterGroup

          disableClusteringAtZoom={15}

          iconCreateFunction={(cluster) => {

            return L.divIcon({

              html: `

                <div class="cluster-icon">

                  ${cluster.getChildCount()}

                </div>

              `,

              className: "",

              iconSize: [
                50,
                50
              ],

            });

          }}

        >

          {ubicaciones.map((ubicacion) => (

            <Marker

              key={ubicacion.id}

              position={[

                Number(ubicacion.latitud),

                Number(ubicacion.longitud)

              ]}

              icon={

                tiendaCercana?.id === ubicacion.id

                  ? iconoTiendaCercana

                  : iconoCruzBlanca

              }

              zIndexOffset={

                tiendaCercana?.id === ubicacion.id

                  ? 1000

                  : 0

              }

            >

              <Popup>

                <strong>

                  {ubicacion.nombre}

                </strong>

                <br />

                Dirección:{" "}

                {ubicacion.tipo}


                {tiendaCercana?.id === ubicacion.id && (

                  <>

                    <br />
                    <br />

                    <span className="text-success">

                      Tu tienda más cercana

                    </span>

                  </>

                )}

              </Popup>

            </Marker>

          ))}

        </MarkerClusterGroup>

      </MapContainer>

    </div>

  );

}


export default MapaProducto;
