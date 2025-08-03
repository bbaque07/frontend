import React, { useEffect, useState, useCallback } from "react";
import {
  FlatList,
  View,
  TextInput,
  TouchableOpacity,
  Text,
  Modal,
  Alert,
  RefreshControl,
} from "react-native";
import {
  obtenerParqueaderos,
  eliminarParqueadero,
} from "../../src/api/axiosClient";
import { useNavigation } from "@react-navigation/native";
import LayoutAdmin from "../../components/LayoutAdmin.js";
import RegistrarParqueaderoStyles from "../../Styles/Admin/RegistrarParqueaderoStyles.js";

// Custom debounce function
const debounce = (func, wait) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

export default function Parqueaderos() {
  const navigation = useNavigation();
  const [parqueaderos, setParqueaderos] = useState([]);
  const [filteredParqueaderos, setFilteredParqueaderos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all"); // all, activo, inactivo
  const [modalVisible, setModalVisible] = useState(false);
  const [parqueaderoToDelete, setParqueaderoToDelete] = useState(null);

  // Cargar datos
  const cargarDatos = useCallback(async () => {
    setLoading(true);
    try {
      const data = await obtenerParqueaderos();
      // Asegurar que los datos tengan ocupacion_actual
      const normalizedData = data.map((item) => ({...item,
        ocupacion_actual: item.ocupacion_actual || 0,
      }));
      setParqueaderos(normalizedData);
      applyFilters(normalizedData, searchQuery, filterStatus);
    } catch (error) {
      Alert.alert(
        "Error",
        error.message || "No se pudieron cargar los parqueaderos"
      );
    } finally {
      setLoading(false);
    }
  }, [searchQuery, filterStatus]);

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", cargarDatos);
    return unsubscribe;
  }, [navigation, cargarDatos]);

  // Aplicar filtros
  const applyFilters = (data, query, status) => {
    let filtered = data;
    if (query) {
      filtered = filtered.filter(
        (p) =>
          p.nombre.toLowerCase().includes(query.toLowerCase()) ||
          p.direccion.toLowerCase().includes(query.toLowerCase())
      );
    }
    if (status !== "all") {
      filtered = filtered.filter((p) => p.estado === status);
    }
    setFilteredParqueaderos(filtered);
  };

  // Búsqueda con debounce
  const debouncedSearch = useCallback(
    debounce((query) => {
      setSearchQuery(query);
      applyFilters(parqueaderos, query, filterStatus);
    }, 300),
    [parqueaderos, filterStatus]
  );

  // Manejar eliminación
  const handleEliminar = async () => {
    try {
      await eliminarParqueadero(parqueaderoToDelete);
      setModalVisible(false);
      cargarDatos();
      Alert.alert("Éxito", "Parqueadero eliminado correctamente");
    } catch (error) {
      Alert.alert(
        "Error",
        error.message || "No se pudo eliminar el parqueadero"
      );
    }
  };

  const showDeleteModal = (id) => {
    setParqueaderoToDelete(id);
    setModalVisible(true);
  };

  const navigateTo = (screen, params = {}) => {
    navigation.navigate(screen, params);
  };

  const renderItem = ({ item }) => (
    <View style={RegistrarParqueaderoStyles.card}>
      <View style={RegistrarParqueaderoStyles.cardHeader}>
        <Text style={RegistrarParqueaderoStyles.cardTitle}>
          Nombre del parqueadero:
        </Text>
        <Text style={RegistrarParqueaderoStyles.cardNombre}>{item.nombre}</Text>
        <Text style={RegistrarParqueaderoStyles.cardTitle}>Direccion:</Text>
        <Text style={RegistrarParqueaderoStyles.cardSubtitle}>
          {item.direccion}
        </Text>
        <Text style={RegistrarParqueaderoStyles.cardTitle}>Estado:</Text>
        <Text style={RegistrarParqueaderoStyles.cardSubtitle}>
          {item.estado === "activo" ? "Activo" : "Inactivo"}
        </Text>
      </View>
      <View style={RegistrarParqueaderoStyles.cardContent}>
        <Text style={RegistrarParqueaderoStyles.ocupacion}>
          Ocupación: {item.ocupacion_actual}/{item.capacidad_total} (
          {item.capacidad_total > 0 ? ((item.ocupacion_actual / item.capacidad_total) * 100).toFixed(1): 0}%)
        </Text>
        <View style={RegistrarParqueaderoStyles.buttonsContainer}>
          <TouchableOpacity
            style={RegistrarParqueaderoStyles.actionEspacio}
            onPress={() => navigateTo("Espacios", { parqueadero: item })}
          >
            <Text style={RegistrarParqueaderoStyles.buttonEspacio}>
              Espacios
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={RegistrarParqueaderoStyles.actionTarifa}
            onPress={() => navigateTo("Tarifas", { parqueadero: item })}
          >
            <Text style={RegistrarParqueaderoStyles.buttonTarifa}>Tarifas</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={RegistrarParqueaderoStyles.actionUser}
            onPress={() =>
              navigateTo("UsuariosBloqueados", { parqueadero: item })
            }
          >
            <Text style={RegistrarParqueaderoStyles.buttonUser}>Usuarios</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={RegistrarParqueaderoStyles.cardActions}>
        <TouchableOpacity
          style={RegistrarParqueaderoStyles.actionTextButton}
          onPress={() => navigateTo("EditarParqueadero", { id: item.id })}
        >
          <Text style={RegistrarParqueaderoStyles.actionText}>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => showDeleteModal(item.id)}>
          <Text style={RegistrarParqueaderoStyles.deleteText}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderEmptyState = () => (
    <View style={RegistrarParqueaderoStyles.emptyState}>
      <Text style={RegistrarParqueaderoStyles.emptyText}>
        No hay parqueaderos disponibles.
      </Text>
      <TouchableOpacity
        style={RegistrarParqueaderoStyles.addButton}
        onPress={() => navigateTo("CrearParqueadero")}
      >
        <Text style={RegistrarParqueaderoStyles.buttonText}>
          Crear Parqueadero
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <LayoutAdmin>
      <View style={RegistrarParqueaderoStyles.container}>
        <Modal
          visible={modalVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={RegistrarParqueaderoStyles.modalOverlay}>
            <View style={RegistrarParqueaderoStyles.modalContent}>
              <Text style={RegistrarParqueaderoStyles.modalTitle}>
                Confirmar Eliminación
              </Text>
              <Text style={RegistrarParqueaderoStyles.modalText}>
                ¿Estás seguro de eliminar este parqueadero? Esta acción no se
                puede deshacer.
              </Text>
              <View style={RegistrarParqueaderoStyles.modalButtons}>
                <TouchableOpacity
                  style={RegistrarParqueaderoStyles.modalButton}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={RegistrarParqueaderoStyles.modalButtonText}>
                    Cancelar
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    RegistrarParqueaderoStyles.modalButton,
                    RegistrarParqueaderoStyles.deleteButton,
                  ]}
                  onPress={handleEliminar}
                >
                  <Text style={RegistrarParqueaderoStyles.modalButtonText}>
                    Eliminar
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        <TextInput
          placeholder="Buscar por nombre o dirección"
          value={searchQuery}
          onChangeText={debouncedSearch}
          style={RegistrarParqueaderoStyles.searchBar}
        />

        <View style={RegistrarParqueaderoStyles.filterContainer}>
          <TouchableOpacity
            style={[
              RegistrarParqueaderoStyles.filterButton,
              filterStatus === "all" &&
                RegistrarParqueaderoStyles.filterButtonActive,
            ]}
            onPress={() => {
              setFilterStatus("all");
              applyFilters(parqueaderos, searchQuery, "all");
            }}
          >
            <Text style={RegistrarParqueaderoStyles.filterText}>Todos</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              RegistrarParqueaderoStyles.filterButton,
              filterStatus === "activo" &&
                RegistrarParqueaderoStyles.filterButtonActive,
            ]}
            onPress={() => {
              setFilterStatus("activo");
              applyFilters(parqueaderos, searchQuery, "activo");
            }}
          >
            <Text style={RegistrarParqueaderoStyles.filterText}>Activos</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              RegistrarParqueaderoStyles.filterButton,
              filterStatus === "inactivo" &&
                RegistrarParqueaderoStyles.filterButtonActive,
            ]}
            onPress={() => {
              setFilterStatus("inactivo");
              applyFilters(parqueaderos, searchQuery, "inactivo");
            }}
          >
            <Text style={RegistrarParqueaderoStyles.filterText}>Inactivos</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={RegistrarParqueaderoStyles.addButton}
          onPress={() => navigateTo("CrearParqueadero")}
        >
          <Text style={RegistrarParqueaderoStyles.buttonText}>
            Nuevo Parqueadero
          </Text>
        </TouchableOpacity>

        <FlatList
          data={filteredParqueaderos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={RegistrarParqueaderoStyles.listContainer}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={cargarDatos} />
          }
          ListEmptyComponent={renderEmptyState}
        />
      </View>
    </LayoutAdmin>
  );
}
