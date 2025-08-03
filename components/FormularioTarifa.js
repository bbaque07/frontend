import React, { useState, useEffect } from "react";
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
} from "react-native";
import FormularioEspacioStyles from "../Styles/components/FormularioEspacioStyles";

const UNIDADES = ["hora", "día"];
const TIPOS = ["carro", "moto", "camion"];

export default function FormularioTarifa({
  onSubmit,
  initialData,
  loading,
  tiposCreados = [], // Recibe array con tipos ya creados, ej: ['carro', 'moto']
}) {
  const [tipo, setTipo] = useState("carro");
  const [precio, setPrecio] = useState("");
  const [unidad, setUnidad] = useState("hora");

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setTipo(initialData.tipo || "carro");
      setPrecio(initialData.precio?.toString() || "");
      setUnidad(initialData.unidad || "hora");
    }
  }, [initialData]);

  // Validación extendida:
  const validar = () => {
    const newErrors = {};

    const precioNum = parseFloat(precio);
    if (!precio || isNaN(precioNum)) {
      newErrors.precio = "El precio debe ser un número válido";
    } else if (precioNum < 0.01) {
      newErrors.precio = "El precio debe ser al menos 0.01";
    }

    if (!TIPOS.includes(tipo)) {
      newErrors.tipo = "Tipo de vehículo inválido";
    } else if (tiposCreados.includes(tipo) && (!initialData || initialData.tipo !== tipo)) {
      // Si el tipo ya está creado y no es edición, error
      newErrors.tipo = `Ya existe una tarifa para ${tipo}`;
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validar()) return;
    onSubmit({ tipo, precio: parseFloat(precio), unidad });
  };

  // Deshabilitar las opciones cuyo tipo ya fue creado (salvo si estamos editando ese tipo)
  const tiposDisponibles = TIPOS.map((t) => ({
    tipo: t,
    disabled: tiposCreados.includes(t) && (!initialData || initialData.tipo !== t),
  }));

  const esFormularioValido =
    precio !== "" &&
    !isNaN(parseFloat(precio)) &&
    parseFloat(precio) >= 0.01 &&
    TIPOS.includes(tipo) &&
    !tiposCreados.includes(tipo) || (initialData && initialData.tipo === tipo) &&
    Object.keys(errors).length === 0;

  return (
    <View style={FormularioEspacioStyles.container}>
      <Text style={FormularioEspacioStyles.sectionTitle}>Tipo de Vehículo</Text>
      {tiposDisponibles.map(({ tipo: t, disabled }) => (
        <TouchableOpacity
          key={t}
          onPress={() => !disabled && setTipo(t)}
          style={[
            FormularioEspacioStyles.radioOption,
            disabled && { opacity: 0.5 },
          ]}
          disabled={disabled}
        >
          <View style={FormularioEspacioStyles.radioCircle}>
            {tipo === t && <View style={FormularioEspacioStyles.radioSelected} />}
          </View>
          <Text style={FormularioEspacioStyles.radioLabel}>{t}</Text>
        </TouchableOpacity>
      ))}

      <Text style={FormularioEspacioStyles.sectionTitle}>Precio</Text>
      <TextInput
        style={FormularioEspacioStyles.input}
        placeholder="Precio (ej. 500)"
        value={precio}
        onChangeText={setPrecio}
        keyboardType="numeric"
      />
      {errors.precio && (
        <Text style={FormularioEspacioStyles.errorText}>{errors.precio}</Text>
      )}

      <Text style={FormularioEspacioStyles.sectionTitle}>Unidad</Text>
      {UNIDADES.map((u) => (
        <TouchableOpacity
          key={u}
          onPress={() => setUnidad(u)}
          style={FormularioEspacioStyles.radioOption}
        >
          <View style={FormularioEspacioStyles.radioCircle}>
            {unidad === u && <View style={FormularioEspacioStyles.radioSelected} />}
          </View>
          <Text style={FormularioEspacioStyles.radioLabel}>{u}</Text>
        </TouchableOpacity>
      ))}

      {errors.tipo && (
        <Text style={FormularioEspacioStyles.errorText}>{errors.tipo}</Text>
      )}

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
