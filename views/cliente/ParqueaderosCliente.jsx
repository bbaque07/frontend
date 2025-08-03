import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Button,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Platform,
} from "react-native";
import { obtenerParqueaderos } from "../../src/api/axiosClient";
import { obtenerEspacios } from "../../src/api/axiosClient";
import LayoutCliente from "../../components/LayoutCliente";
import ParqueaderosClienteStyles from "../../Styles/cliente/ParqueaderosClienteStyles";

export default function ParqueaderosCliente({ navigation }) {
  const [parqueaderos, setParqueaderos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filtros, setFiltros] = useState({
    ubicacion: "",
    precioMin: "",
    precioMax: "",
    estado: null,
    tipoVehiculo: null,
    ocupacionMin: "",
    ocupacionMax: "",
  });
  const [mostrarFiltros, setMostrarFiltros] = useState(false);

  const cargarParqueaderos = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await obtenerParqueaderos();
      console.log("Datos crudos del API:", data); // ← Esto muestra TODOS los parqueaderos recibidos

      const parqueaderosConEspacios = await Promise.all(
        data.map(async (p) => {
          try {
            const espacios = await obtenerEspacios(p.id);
            return { ...p, espacios };
          } catch (e) {
            console.error(`Error cargando espacios de parqueadero ${p.id}:`, e);
            return { ...p, espacios: [] };
          }
        })
      );

      if (parqueaderosConEspacios.length === 0) {
        setError("No hay parqueaderos disponibles actualmente");
      }

      setParqueaderos(parqueaderosConEspacios);
    } catch (err) {
      console.error("Error general:", err);
      setError("Error al cargar parqueaderos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarParqueaderos();
  }, []);

  const aplicarFiltros = () => {
    return parqueaderos.filter((parqueadero) => {
      // Filtro por ubicación
      if (filtros.ubicacion) {
        const ubicacionLower = filtros.ubicacion.toLowerCase();
        if (
          !parqueadero.nombre.toLowerCase().includes(ubicacionLower) &&
          !parqueadero.direccion.toLowerCase().includes(ubicacionLower)
        ) {
          return false;
        }
      }

      // Filtro por precio
      if (filtros.precioMin || filtros.precioMax) {
        const minPrecio = filtros.precioMin ? Number(filtros.precioMin) : 0;
        const maxPrecio = filtros.precioMax
          ? Number(filtros.precioMax)
          : Infinity;

        if (parqueadero.tarifas && parqueadero.tarifas.length > 0) {
          const precioMinParqueadero = Math.min(
            ...parqueadero.tarifas.map((t) => t.precio)
          );
          if (
            precioMinParqueadero < minPrecio ||
            precioMinParqueadero > maxPrecio
          ) {
            return false;
          }
        } else {
          return false;
        }
      }

      // Filtro por estado (corregido)
      if (
        filtros.estado !== null &&
        parqueadero.estado.toLowerCase() !== filtros.estado.toLowerCase()
      ) {
        return false;
      }

      // Filtro por ocupación
      if (filtros.ocupacionMin || filtros.ocupacionMax) {
        const minOcupacion = filtros.ocupacionMin
          ? Number(filtros.ocupacionMin)
          : 0;
        const maxOcupacion = filtros.ocupacionMax
          ? Number(filtros.ocupacionMax)
          : Infinity;
        const porcentajeOcupacion =
          (parqueadero.ocupacion_actual / parqueadero.capacidad_total) * 100;

        if (
          porcentajeOcupacion < minOcupacion ||
          porcentajeOcupacion > maxOcupacion
        ) {
          return false;
        }
      }

      return true;
    });
  };

  const parqueaderosFiltrados = aplicarFiltros();

  const handleVerDetalle = (parqueadero) => {
    if (parqueadero.estado === "mantenimiento") {
      navigation.navigate("DetalleMantenimiento", { parqueadero });
    } else {
      navigation.navigate("DetalleParqueadero", { parqueadero });
    }
  };

  const limpiarFiltros = () => {
    setFiltros({
      ubicacion: "",
      precioMin: "",
      precioMax: "",
      estado: null,
      tipoVehiculo: null,
      ocupacionMin: "",
      ocupacionMax: "",
    });
  };

  if (loading) {
    return (
      <LayoutCliente>
        <ActivityIndicator
          size="large"
          style={ParqueaderosClienteStyles.loader}
        />
      </LayoutCliente>
    );
  }

  // Determinar número de columnas según el tamaño de la pantalla
  const windowWidth = Dimensions.get("window").width;
  const numColumns = windowWidth > 600 ? 3 : 2;
  const cardWidth = (windowWidth - 32) / numColumns - 10;

  return (
    <LayoutCliente>
      <View style={ParqueaderosClienteStyles.container}>
        <View style={ParqueaderosClienteStyles.header}>
          <Text style={ParqueaderosClienteStyles.titulo}>Parqueaderos</Text>
          <TouchableOpacity
            style={ParqueaderosClienteStyles.filtrosButton}
            onPress={() => setMostrarFiltros(!mostrarFiltros)}
          >
            <Text style={ParqueaderosClienteStyles.filtrosButtonText}>
              {mostrarFiltros ? "Ocultar filtros" : "Mostrar filtros"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Filtros - Versión vertical */}
        {mostrarFiltros && (
          <View style={ParqueaderosClienteStyles.filtrosContainer}>
            {/* Filtro de ubicación */}
            <View style={ParqueaderosClienteStyles.filtroGroup}>
              <Text style={ParqueaderosClienteStyles.filtroLabel}>
                Buscar por nombre o dirección
              </Text>
              <TextInput
                style={ParqueaderosClienteStyles.filtroInput}
                placeholder="Ej: Centro Comercial"
                value={filtros.ubicacion}
                onChangeText={(text) =>
                  setFiltros({ ...filtros, ubicacion: text })
                }
              />
            </View>

            {/* Filtro de estado */}
            {/* Filtro de estado */}
            <View style={ParqueaderosClienteStyles.filtroGroup}>
              <Text style={ParqueaderosClienteStyles.filtroLabel}>
                Estado del parqueadero
              </Text>
              <View style={ParqueaderosClienteStyles.opcionesContainer}>
                <TouchableOpacity
                  style={[
                    ParqueaderosClienteStyles.opcionBoton,
                    filtros.estado === "activo" &&
                      ParqueaderosClienteStyles.opcionBotonSeleccionado,
                  ]}
                  onPress={() => setFiltros({ ...filtros, estado: "activo" })}
                >
                  <Text
                    style={[
                      ParqueaderosClienteStyles.opcionTexto,
                      filtros.estado === "activo" &&
                        ParqueaderosClienteStyles.opcionTextoSeleccionado,
                    ]}
                  >
                    Activo
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    ParqueaderosClienteStyles.opcionBoton,
                    filtros.estado === "inactivo" &&
                      ParqueaderosClienteStyles.opcionBotonSeleccionado,
                  ]}
                  onPress={() => setFiltros({ ...filtros, estado: "inactivo" })}
                >
                  <Text
                    style={[
                      ParqueaderosClienteStyles.opcionTexto,
                      filtros.estado === "inactivo" &&
                        ParqueaderosClienteStyles.opcionTextoSeleccionado,
                    ]}
                  >
                    Inactivo
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    ParqueaderosClienteStyles.opcionBoton,
                    filtros.estado === "mantenimiento" &&
                      ParqueaderosClienteStyles.opcionBotonSeleccionado,
                  ]}
                  onPress={() =>
                    setFiltros({ ...filtros, estado: "mantenimiento" })
                  }
                >
                  <Text
                    style={[
                      ParqueaderosClienteStyles.opcionTexto,
                      filtros.estado === "mantenimiento" &&
                        ParqueaderosClienteStyles.opcionTextoSeleccionado,
                    ]}
                  >
                    Mantenimiento
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={ParqueaderosClienteStyles.limpiarBoton}
                  onPress={() => setFiltros({ ...filtros, estado: null })}
                >
                  <Text style={ParqueaderosClienteStyles.limpiarTexto}>
                    Todos
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Filtro de precio */}
            <View style={ParqueaderosClienteStyles.filtroGroup}>
              <Text style={ParqueaderosClienteStyles.filtroLabel}>
                Rango de precios
              </Text>
              <View style={ParqueaderosClienteStyles.rangoContainer}>
                <TextInput
                  style={[
                    ParqueaderosClienteStyles.filtroInput,
                    ParqueaderosClienteStyles.rangoInput,
                  ]}
                  placeholder="Mínimo $"
                  keyboardType="numeric"
                  value={filtros.precioMin}
                  onChangeText={(text) =>
                    setFiltros({ ...filtros, precioMin: text })
                  }
                />
                <Text style={ParqueaderosClienteStyles.rangoSeparador}>-</Text>
                <TextInput
                  style={[
                    ParqueaderosClienteStyles.filtroInput,
                    ParqueaderosClienteStyles.rangoInput,
                  ]}
                  placeholder="Máximo $"
                  keyboardType="numeric"
                  value={filtros.precioMax}
                  onChangeText={(text) =>
                    setFiltros({ ...filtros, precioMax: text })
                  }
                />
              </View>
            </View>

            {/* Filtro de ocupación */}
            <View style={ParqueaderosClienteStyles.filtroGroup}>
              <Text style={ParqueaderosClienteStyles.filtroLabel}>
                Ocupación actual (%)
              </Text>
              <View style={ParqueaderosClienteStyles.rangoContainer}>
                <TextInput
                  style={[
                    ParqueaderosClienteStyles.filtroInput,
                    ParqueaderosClienteStyles.rangoInput,
                  ]}
                  placeholder="Mínimo %"
                  keyboardType="numeric"
                  value={filtros.ocupacionMin}
                  onChangeText={(text) =>
                    setFiltros({ ...filtros, ocupacionMin: text })
                  }
                />
                <Text style={ParqueaderosClienteStyles.rangoSeparador}>-</Text>
                <TextInput
                  style={[
                    ParqueaderosClienteStyles.filtroInput,
                    ParqueaderosClienteStyles.rangoInput,
                  ]}
                  placeholder="Máximo %"
                  keyboardType="numeric"
                  value={filtros.ocupacionMax}
                  onChangeText={(text) =>
                    setFiltros({ ...filtros, ocupacionMax: text })
                  }
                />
              </View>
            </View>

            {/* Botones de acción */}
            <View style={ParqueaderosClienteStyles.accionesContainer}>
              <TouchableOpacity
                style={[
                  ParqueaderosClienteStyles.accionButton,
                  ParqueaderosClienteStyles.limpiarButton,
                ]}
                onPress={limpiarFiltros}
              >
                <Text style={ParqueaderosClienteStyles.accionButtonText}>
                  Limpiar filtros
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  ParqueaderosClienteStyles.accionButton,
                  ParqueaderosClienteStyles.aplicarButton,
                ]}
                onPress={() => setMostrarFiltros(false)}
              >
                <Text style={ParqueaderosClienteStyles.accionButtonText}>
                  Aplicar filtros
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Lista de parqueaderos */}
        {error ? (
          <View style={ParqueaderosClienteStyles.errorContainer}>
            <Text style={ParqueaderosClienteStyles.errorText}>{error}</Text>
            <Button title="Reintentar" onPress={cargarParqueaderos} />
          </View>
        ) : (
          <FlatList
            data={parqueaderosFiltrados}
            keyExtractor={(item) => item.id.toString()}
            numColumns={numColumns}
            columnWrapperStyle={
              numColumns > 1 ? ParqueaderosClienteStyles.columnWrapper : null
            }
            contentContainerStyle={ParqueaderosClienteStyles.listaContent}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[ParqueaderosClienteStyles.card, { width: cardWidth }]}
                onPress={() => handleVerDetalle(item)}
                activeOpacity={0.7}
              >
                <Text
                  style={ParqueaderosClienteStyles.cardTitle}
                  numberOfLines={1}
                >
                  {item.nombre}
                </Text>
                <Text
                  style={ParqueaderosClienteStyles.cardSubtitle}
                  numberOfLines={2}
                >
                  {item.direccion}
                </Text>

                <View style={ParqueaderosClienteStyles.cardInfoRow}>
                  <Text style={ParqueaderosClienteStyles.cardInfoLabel}>
                    Ocupación:
                  </Text>
                  <Text style={ParqueaderosClienteStyles.cardInfoValue}>
                    {item.ocupacion_actual}/{item.capacidad_total}
                  </Text>
                </View>

                <View style={ParqueaderosClienteStyles.cardInfoRow}>
                  <Text style={ParqueaderosClienteStyles.cardInfoLabel}>
                    Estado:
                  </Text>
                  <Text
                    style={[
                      ParqueaderosClienteStyles.cardInfoValue,
                      item.estado === "activo"
                        ? ParqueaderosClienteStyles.estadoActivo
                        : item.estado === "inactivo"
                        ? ParqueaderosClienteStyles.estadoInactivo
                        : ParqueaderosClienteStyles.estadoMantenimiento,
                    ]}
                  >
                    {item.estado}
                  </Text>
                </View>

                {item.tarifas && item.tarifas.length > 0 && (
                  <View style={ParqueaderosClienteStyles.cardInfoRow}>
                    <Text style={ParqueaderosClienteStyles.cardInfoLabel}>
                      Precio desde:
                    </Text>
                    <Text style={ParqueaderosClienteStyles.cardInfoValue}>
                      ${Math.min(...item.tarifas.map((t) => t.precio))}
                    </Text>
                  </View>
                )}

                {item.espacios && item.espacios.length > 0 && (
                  <View style={ParqueaderosClienteStyles.cardInfoRow}>
                    <Text style={ParqueaderosClienteStyles.cardInfoLabel}>
                      Vehículos:
                    </Text>
                    <Text
                      style={ParqueaderosClienteStyles.cardInfoValue}
                      numberOfLines={1}
                    >
                      {[
                        ...new Set(item.espacios.map((e) => e.tipo_vehiculo)),
                      ].join(", ")}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            )}
            ListEmptyComponent={
              <View style={ParqueaderosClienteStyles.emptyContainer}>
                <Text style={ParqueaderosClienteStyles.emptyText}>
                  No se encontraron parqueaderos con los filtros aplicados
                </Text>
                <TouchableOpacity
                  style={[
                    ParqueaderosClienteStyles.accionButton,
                    ParqueaderosClienteStyles.limpiarButton,
                  ]}
                  onPress={limpiarFiltros}
                >
                  <Text style={ParqueaderosClienteStyles.accionButtonText}>
                    Limpiar filtros
                  </Text>
                </TouchableOpacity>
              </View>
            }
          />
        )}
      </View>
    </LayoutCliente>
  );
}
