// screens/CrearParqueadero.js
import React from "react";
import { SafeAreaView, ScrollView, Text } from "react-native";
import FormularioParqueadero from "../../components/FormularioParqueadero";
import { crearParqueadero } from "../../src/api/axiosClient";
import { useNavigation } from "@react-navigation/native";
import LayoutAdmin from "../../components/LayoutAdmin.js";
import FormularioParqueaderoStyles from "../../Styles/components/FormularioParqueaderoStyles.js";

export default function CrearParqueadero() {
  const navigation = useNavigation();

  const handleCrear = async (data) => {
    try {
      await crearParqueadero(data);
      alert("Parqueadero creado");
      navigation.goBack();
    } catch (error) {
      alert(error.message || "Error al crear parqueadero");
    }
  };

  return (
    <ScrollView>
      <LayoutAdmin>
        {/* Encabezado fijo */}
        <Text style={FormularioParqueaderoStyles.textttile}>
          Registrar Parqueadero
        </Text>
        
        <FormularioParqueadero
          onSubmit={handleCrear}
          submitText="Crear Parqueadero"
        />
      </LayoutAdmin>
    </ScrollView>
  );
}
