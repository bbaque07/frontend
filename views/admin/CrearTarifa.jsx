import React, { useState, useEffect } from "react";
import { View, Alert, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { Text } from "react-native-paper";
import FormularioTarifa from "../../components/FormularioTarifa";
import { crearTarifa, obtenerTarifas } from "../../src/api/axiosClient"; // Asumo que tienes esta función para traer tarifas
import { useNavigation, useRoute } from "@react-navigation/native";

export default function CrearTarifa() {
  const { params } = useRoute();
  const { parqueadero } = params;
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [tiposCreados, setTiposCreados] = useState([]);

  useEffect(() => {
    // Cargar tarifas existentes y extraer los tipos
    const cargarTipos = async () => {
      try {
        const tarifas = await obtenerTarifas(parqueadero.id);
        // Extraemos los tipos que ya existen
        const tipos = tarifas.map((t) => t.tipo);
        setTiposCreados(tipos);
      } catch (error) {
        Alert.alert("Error", "No se pudieron cargar las tarifas existentes.");
      }
    };
    cargarTipos();
  }, [parqueadero.id]);

  const handleCrear = async (datos) => {
    try {
      setLoading(true);
      await crearTarifa(parqueadero.id, datos);
      navigation.goBack();
    } catch (error) {
      Alert.alert("Error", error.message || "No se pudo crear la tarifa");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
      keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
    >
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text variant="titleLarge" style={{ marginBottom: 16 }}>
          Crear Nueva Tarifa
        </Text>
        <FormularioTarifa 
          onSubmit={handleCrear} 
          loading={loading} 
          tiposCreados={tiposCreados} // <-- Aquí pasamos los tipos ya creados
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
