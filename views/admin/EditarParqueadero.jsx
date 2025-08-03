// screens/EditarParqueadero.js
import React, { useEffect, useState } from "react";
import { View, StyleSheet, ActivityIndicator, Alert } from "react-native";
import FormularioParqueadero from "../../components/FormularioParqueadero";
import {
  obtenerParqueaderos,
  actualizarParqueadero,
} from "../../src/api/axiosClient";
import { useRoute, useNavigation } from "@react-navigation/native";
import LayoutAdmin from "../../components/LayoutAdmin";

export default function EditarParqueadero() {
  const { id } = useRoute().params;
  const navigation = useNavigation();
  const [parqueadero, setParqueadero] = useState(null);
  const [loading, setLoading] = useState(true);

  const cargarDatos = async () => {
    try {
      const todos = await obtenerParqueaderos();
      const actual = todos.find((p) => p.id === id);
      if (!actual) throw new Error("Parqueadero no encontrado");
      setParqueadero(actual);
    } catch (error) {
      Alert.alert("Error", error.message || "No se pudo cargar el parqueadero");
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const handleGuardar = async (data) => {
    try {
      setLoading(true);
      await actualizarParqueadero(id, data);
      Alert.alert("Éxito", "Parqueadero actualizado correctamente");
      navigation.goBack();
    } catch (error) {
      Alert.alert("Error", error.message || "No se pudo guardar");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#6200ee" />
      </View>
    );
  }

  if (!parqueadero) return null;

  return (
    <LayoutAdmin>
      <View style={styles.container}>
        <FormularioParqueadero
          initialValues={parqueadero}
          onSubmit={handleGuardar}
          submitText="Guardar Cambios"
        />
      </View>
    </LayoutAdmin>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
