import React, { useEffect, useState } from "react";
import { View, FlatList, Alert } from "react-native";
import { Text, Button, Surface, Chip, useTheme } from "react-native-paper";
import { useNavigation, useRoute } from "@react-navigation/native";
import LayoutAdmin from "../../components/LayoutAdmin";
import TarifaStyles from "../../Styles/Admin/TarifaStyles";
import { obtenerTarifas, eliminarTarifa } from "../../src/api/axiosClient";

export default function Tarifas() {
  const theme = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const parqueadero = route.params?.parqueadero;

  const [tarifas, setTarifas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => cargarTarifas());
    return unsubscribe;
  }, [navigation]);

  const cargarTarifas = async (isRefresh = false) => {
    try {
      isRefresh ? setRefreshing(true) : setLoading(true);
      const data = await obtenerTarifas(parqueadero.id);
      setTarifas(data);
    } catch (error) {
      Alert.alert("Error", "No se pudieron cargar las tarifas.");
    } finally {
      isRefresh ? setRefreshing(false) : setLoading(false);
    }
  };

  const handleEliminar = async (id) => {
    try {
      await eliminarTarifa(id);
      cargarTarifas();
    } catch (error) {
      Alert.alert("Error", "No se pudo eliminar la tarifa.");
    }
  };

  const navigateTo = (screen, params = {}) => {
    navigation.navigate(screen, { ...params, parqueadero });
  };

  const renderItem = ({ item }) => (
    <Surface style={TarifaStyles.surfaceCard}>
      <Text style={TarifaStyles.textTitle}>Tipo de vehículo: {item.tipo}</Text>
      <Text style={TarifaStyles.text}>Precio: ${item.precio}</Text>
      <Text style={TarifaStyles.text}>Unidad: {item.unidad}</Text>
      <Chip
        style={[
          TarifaStyles.estadoChip,
          item.activo ? TarifaStyles.estadoActivo : TarifaStyles.estadoInactivo,
        ]}
        mode="outlined"
      >
        {item.activo ? "Activo" : "Inactivo"}
      </Chip>

      <View style={TarifaStyles.actionsContainer}>
        <Button
          mode="outlined"
          icon="pencil"
          onPress={() => navigateTo("EditarTarifa", { tarifa: item })}
          style={TarifaStyles.actionButton}
        >
          Editar
        </Button>
        <Button
          mode="contained"
          icon="delete"
          buttonColor={theme.colors.error}
          textColor={theme.colors.onError}
          onPress={() => handleEliminar(item.id)}
          style={TarifaStyles.actionButton}
        >
          Eliminar
        </Button>
      </View>
    </Surface>
  );

  if (!parqueadero) {
    return (
      <View style={TarifaStyles.noParqueaderoContainer}>
        <Text>No se seleccionó un parqueadero</Text>
        <Button onPress={() => navigation.goBack()}>Volver</Button>
      </View>
    );
  }

  return (
    <LayoutAdmin>
      <View style={TarifaStyles.container}>
        <View style={TarifaStyles.header}>
          <Text style={TarifaStyles.title}>Tarifas para:</Text>
          <Text style={TarifaStyles.titleName}>{parqueadero.nombre}</Text>
                    <Text style={TarifaStyles.title}>Direccion:</Text>
          <Text style={TarifaStyles.titleName}>{parqueadero.direccion}</Text>
        </View>

        <Button
          icon="plus"
          mode="contained"
          onPress={() => navigateTo("CrearTarifa")}
          style={TarifaStyles.addButton}
        >
          Nueva Tarifa
        </Button>

        <FlatList
          data={tarifas}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          onRefresh={() => cargarTarifas(true)}
          refreshing={refreshing}
          contentContainerStyle={TarifaStyles.listContent}
          ListEmptyComponent={
            !loading && (
              <View style={TarifaStyles.emptyList}>
                <Text>No hay tarifas registradas</Text>
                <Button onPress={cargarTarifas} icon="refresh">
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
