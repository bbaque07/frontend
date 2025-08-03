import React, { useState } from "react";
import { View, Alert } from "react-native";
import { Text } from "react-native-paper";
import FormularioEspacio from "../../components/FormularioEspacio";
import { actualizarEspacio } from "../../src/api/axiosClient";
import { useNavigation, useRoute } from "@react-navigation/native";
import LayoutAdmin from "../../components/LayoutAdmin";
import FormularioEspacioStyles from "../../Styles/components/FormularioEspacioStyles";

export default function EditarEspacio() {
  const { params } = useRoute();
  const { espacio } = params;
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);

  const handleActualizar = async (datos) => {
    try {
      setLoading(true);
      await actualizarEspacio(espacio.id, datos);
      navigation.goBack(); // Regresa a la lista
    } catch (error) {
      Alert.alert("Error", error.message || "No se pudo actualizar el espacio");
    } finally {
      setLoading(false);
    }
  };

  return (
    <LayoutAdmin>
      <Text variant="titleLarge" style={FormularioEspacioStyles.TextTittle}>
        Editar espacio
      </Text>
      <FormularioEspacio initialData={espacio} onSubmit={handleActualizar} loading={loading} />
    </LayoutAdmin>
  );
}
