import React, { useEffect, useState } from "react";
import { View, FlatList, Alert } from "react-native";
import { Text, Button, Surface, Chip, useTheme } from "react-native-paper";
import { useNavigation, useRoute } from "@react-navigation/native";
import { obtenerEspacios, eliminarEspacio } from "../../src/api/axiosClient";
import LayoutAdmin from "../../components/LayoutAdmin.js";
import EspaciosStyles from "../../Styles/Admin/EspaciosStyles.js";

export default function Espacios() {
  const theme = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const parqueadero = route.params?.parqueadero;

  const [espacios, setEspacios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [espaciosRestantes, setEspaciosRestantes] = useState(0);  // Estado para los espacios restantes

  // Verificación temprana de parqueadero
  if (!parqueadero) {
    return (
      <View style={EspaciosStyles.noParqueaderoContainer}>
        <Text variant="titleMedium">No se seleccionó un parqueadero</Text>
        <Button
          mode="contained"
          onPress={() => navigation.goBack()}
          style={{ marginTop: 16 }}
        >
          Volver
        </Button>
      </View>
    );
  }

  const cargarEspacios = async (isRefresh = false) => {
    try {
      isRefresh ? setRefreshing(true) : setLoading(true);
      const data = await obtenerEspacios(parqueadero.id);
      setEspacios(data);
      
      // Calcular los espacios ocupados
      const espaciosOcupados = data.filter(item => item.estado === 'disponible' || 'ocupado' || 'bloqueado').length;
      
      // Actualizar el número de espacios restantes
      setEspaciosRestantes(parqueadero.capacidad_total - espaciosOcupados);
    } catch (error) {
      Alert.alert(
        "Error",
        error.message || "No se pudieron cargar los espacios."
      );
    } finally {
      isRefresh ? setRefreshing(false) : setLoading(false);
    }
  };

  const handleEliminar = async (id) => {
    try {
      await eliminarEspacio(id);
      cargarEspacios();
    } catch (error) {
      Alert.alert("Error", "No se pudo eliminar el espacio");
    }
  };

  const navigateTo = (screen, params = {}) => {
    navigation.navigate(screen, { ...params, parqueadero });
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => cargarEspacios());
    return unsubscribe;
  }, [navigation]);

  const renderItem = ({ item }) => (
    <Surface style={EspaciosStyles.surfaceCard}>
      <View style={EspaciosStyles.cardHeader}>
        <Text variant="titleMedium" style={EspaciosStyles.codigoText}>
          Codigo: {item.codigo}
        </Text>
        <Text style={EspaciosStyles.codigoText}>
          Tipo de Vehiculo: {item.tipo_vehiculo}
        </Text>

        <Chip
          mode="outlined"
          style={[
            EspaciosStyles.estadoChip,
            item.estado === "Disponible" && EspaciosStyles.estadoDisponible,
            item.estado === "Ocupado" && EspaciosStyles.estadoOcupado,
          ]}
        >
          Estado:
          {item.estado}
        </Chip>
      </View>

      <View style={EspaciosStyles.actionsContainer}>
        <Button
          mode="outlined"
          icon="pencil"
          style={EspaciosStyles.actionButton}
          onPress={() => navigateTo("EditarEspacio", { espacio: item })}
        >
          Editar
        </Button>
        <Button
          mode="contained"
          icon="delete"
          style={EspaciosStyles.actionButton}
          buttonColor={theme.colors.error}
          textColor={theme.colors.onError}
          onPress={() => handleEliminar(item.id)}
        >
          Eliminar
        </Button>
      </View>
    </Surface>
  );

  return (
    <LayoutAdmin>
      <View style={EspaciosStyles.container}>
        <View style={EspaciosStyles.header}>
          <Text variant="titleLarge" style={EspaciosStyles.title}>Espacios disponibles en:</Text>
          <Text style={EspaciosStyles.titleName}>{parqueadero.nombre}</Text>
          <Text variant="titleLarge" style={EspaciosStyles.title}>Direccion:</Text>
          <Text variant="bodyMedium" style={EspaciosStyles.titleName}>
            {parqueadero.direccion}
          </Text>

          <Text style={EspaciosStyles.title}>
            Espacios restantes para crear: {espaciosRestantes}/{parqueadero.capacidad_total}
          </Text>

        </View>

        <Button
          icon="plus"
          mode="contained"
          onPress={() => navigateTo("CrearEspacio")}
          style={EspaciosStyles.addButton}
          contentStyle={EspaciosStyles.addButtonContent}
        >
          Nuevo Espacio
        </Button>

        <FlatList
          data={espacios}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          onRefresh={() => cargarEspacios(true)}
          refreshing={refreshing}
          contentContainerStyle={EspaciosStyles.listContent}
          ListEmptyComponent={
            !loading && (
              <View style={EspaciosStyles.emptyList}>
                <Text variant="bodyLarge" style={EspaciosStyles.emptyText}>
                  No hay espacios registrados
                </Text>
                <Button
                  mode="outlined"
                  onPress={() => cargarEspacios()}
                  icon="refresh"
                >
                  Recargar
                </Button>
              </View>
            )
          }
        />
      </View>
    </LayoutAdmin>
  );
}
