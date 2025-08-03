import React, { useState, useEffect } from "react";
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
} from "react-native";
import FormularioEspacioStyles from "../Styles/components/FormularioEspacioStyles";

const ESTADOS = ["disponible", "ocupado", "bloqueado"];

export default function FormularioEspacio({ onSubmit, initialData, loading }) {
  const [codigo, setCodigo] = useState("");
  const [estado, setEstado] = useState("disponible");
  const [modalVisible, setModalVisible] = useState(false);
  const [tipoVehiculo, setTipoVehiculo] = useState("carro");
  const esFormularioValido =
    codigo.trim() !== "" && ["carro", "moto", "camion"].includes(tipoVehiculo);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setCodigo(initialData.codigo || "");
      setEstado(initialData.estado || "disponible");
      setTipoVehiculo(initialData?.tipo_vehiculo || "carro");
    }
  }, [initialData]);

  const validar = () => {
    const newErrors = {};
    if (codigo.trim() === "") {
      newErrors.codigo = "El código es obligatorio";
    }
    if (!["carro", "moto", "camion"].includes(tipoVehiculo)) {
      newErrors.tipoVehiculo = "Tipo de vehículo inválido";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validar()) return;
    onSubmit({ codigo, estado, tipo_vehiculo: tipoVehiculo });
  };

  const renderEstadoItem = ({ item }) => (
    <TouchableOpacity
      style={FormularioEspacioStyles.estadoItem}
      onPress={() => {
        setEstado(item);
        setModalVisible(false);
      }}
    >
      <Text style={FormularioEspacioStyles.estadoText}>{item}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={FormularioEspacioStyles.container}>
      <Text style={FormularioEspacioStyles.sectionTitle}>Codigo del espacio</Text>
      <TextInput
        style={FormularioEspacioStyles.input}
        placeholder="Código del espacio"
        value={codigo}
        onChangeText={setCodigo}
      />
      {errors.codigo && (
        <Text style={FormularioEspacioStyles.errorText}>{errors.codigo}</Text>
      )}

      <Text style={FormularioEspacioStyles.sectionTitle}>Tipo de Vehículo</Text>
      {["carro", "moto", "camion"].map((tipo) => (
        <TouchableOpacity
          key={tipo}
          onPress={() => setTipoVehiculo(tipo)}
          style={FormularioEspacioStyles.radioOption}
        >
          <View style={FormularioEspacioStyles.radioCircle}>
            {tipoVehiculo === tipo && (
              <View style={FormularioEspacioStyles.radioSelected} />
            )}
          </View>
          <Text style={FormularioEspacioStyles.radioLabel}>{tipo}</Text>
        </TouchableOpacity>
      ))}
      {errors.tipoVehiculo && (
        <Text style={FormularioEspacioStyles.error}>{errors.tipoVehiculo}</Text>
      )}

      <TouchableOpacity
        style={FormularioEspacioStyles.estadoButton}
        onPress={() => setModalVisible(true)}
      >
        <Text>Estado: {estado}</Text>
      </TouchableOpacity>

      <Modal
        transparent={true}
        animationType="fade"
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={FormularioEspacioStyles.modalOverlay}
          onPress={() => setModalVisible(false)}
        >
          <View style={FormularioEspacioStyles.modalContent}>
            <FlatList
              data={ESTADOS}
              keyExtractor={(item) => item}
              renderItem={renderEstadoItem}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      <TouchableOpacity
        style={[
          FormularioEspacioStyles.submitButton,
          {
            backgroundColor:
              esFormularioValido && !loading ? "#6200ee" : "#aaa",
          },
        ]}
        onPress={handleSubmit}
        disabled={!esFormularioValido || loading}
      >
        <Text style={{ color: "white", textAlign: "center", padding: 10 }}>
          {loading ? "Guardando..." : "Guardar"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
