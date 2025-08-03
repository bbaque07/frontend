import React, { useState } from "react";
import { View, Alert } from "react-native";
import { Text } from "react-native-paper";
import FormularioEspacio from "../../components/FormularioEspacio";
import { crearEspacio } from "../../src/api/axiosClient";
import { useNavigation, useRoute } from "@react-navigation/native";
import LayoutAdmin from "../../components/LayoutAdmin";
import FormularioEspacioStyles from "../../Styles/components/FormularioEspacioStyles";

export default function CrearEspacio() {
  const { params } = useRoute();
  const { parqueadero } = params;
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);

  const handleCrear = async (datos) => {
    try {
      setLoading(true);
      await crearEspacio(parqueadero.id, datos);
      navigation.goBack(); // Regresa a la lista
    } catch (error) {
      Alert.alert("Error", error.message || "No se pudo crear el espacio");
    } finally {
      setLoading(false);
    }
  };

  return (
    <LayoutAdmin>
      <Text variant="titleLarge" style={FormularioEspacioStyles.TextTittle}>
        Crear nuevo espacio
      </Text>
      <FormularioEspacio onSubmit={handleCrear} loading={loading} />
    </LayoutAdmin>
  );
}
