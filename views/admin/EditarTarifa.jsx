import React, { useState } from "react";
import { View, Alert } from "react-native";
import { Text } from "react-native-paper";
import FormularioTarifa from "../../components/FormularioTarifa";
import { actualizarTarifa } from "../../src/api/axiosClient";
import { useRoute, useNavigation } from "@react-navigation/native";

export default function EditarTarifa() {
  const { params } = useRoute();
  const navigation = useNavigation();
  const { tarifa } = params;
  const [loading, setLoading] = useState(false);

  const handleEditar = async (datos) => {
    try {
      setLoading(true);
      await actualizarTarifa(tarifa.id, datos);
      navigation.goBack();
    } catch (e) {
      Alert.alert("Error", e.message || "No se pudo editar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ padding: 16 }}>
      <Text variant="titleLarge" style={{ marginBottom: 12 }}>
        Editar Tarifa
      </Text>
      <FormularioTarifa initialData={tarifa} onSubmit={handleEditar} loading={loading} />
    </View>
  );
}
