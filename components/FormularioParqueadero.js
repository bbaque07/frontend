import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Modal,
  Platform,
} from 'react-native';
import FormularioParqueaderoStyles from '../Styles/components/FormularioParqueaderoStyles'

export default function FormularioParqueadero({ initialValues, onSubmit, submitText }) {
  const [nombre, setNombre] = useState('');
  const [direccion, setDireccion] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [capacidadTotal, setCapacidadTotal] = useState('');
  const [estado, setEstado] = useState('activo');
  const [errors, setErrors] = useState({});
  const [dialogVisible, setDialogVisible] = useState(false);
  const [dialogMessage, setDialogMessage] = useState('');

  useEffect(() => {
    if (initialValues) {
      setNombre(initialValues.nombre || '');
      setDireccion(initialValues.direccion || '');
      setDescripcion(initialValues.descripcion || '');
      setCapacidadTotal(initialValues.capacidad_total ? initialValues.capacidad_total.toString() : '');
      setEstado(initialValues.estado || 'activo');
    }
  }, [initialValues]);

  const validateForm = () => {
    const newErrors = {};
    if (!nombre.trim()) newErrors.nombre = 'El nombre es obligatorio';
    if (!direccion.trim()) newErrors.direccion = 'La dirección es obligatoria';
    if (!capacidadTotal || isNaN(capacidadTotal) || parseInt(capacidadTotal) < 1) {
      newErrors.capacidadTotal = 'La capacidad debe ser un número mayor o igual a 1';
    }
    if (!['activo', 'inactivo', 'mantenimiento'].includes(estado)) {
      newErrors.estado = 'Estado inválido';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      setDialogMessage('Por favor, corrige los errores en el formulario');
      setDialogVisible(true);
      return;
    }
    onSubmit({
      nombre,
      direccion,
      descripcion,
      capacidad_total: parseInt(capacidadTotal),
      estado,
    });
  };

  return (
    <View
      style={FormularioParqueaderoStyles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={100}
    >
      <ScrollView contentContainerStyle={FormularioParqueaderoStyles.container}>
        <Text style={FormularioParqueaderoStyles.label}>Nombre del parqueadero</Text>
        <TextInput
          style={FormularioParqueaderoStyles.input}
          value={nombre}
          onChangeText={setNombre}
          placeholder="Ej: Parqueadero El Centro"
        />
        {errors.nombre && <Text style={FormularioParqueaderoStyles.error}>{errors.nombre}</Text>}

        <Text style={FormularioParqueaderoStyles.label}>Dirección</Text>
        <TextInput
          style={FormularioParqueaderoStyles.input}
          value={direccion}
          onChangeText={setDireccion}
          placeholder="Ingrese la dirección completa"
        />
        {errors.direccion && <Text style={FormularioParqueaderoStyles.error}>{errors.direccion}</Text>}

        <Text style={FormularioParqueaderoStyles.label}>Descripción</Text>
        <TextInput
          style={[FormularioParqueaderoStyles.input, { height: 100 }]}
          value={descripcion}
          onChangeText={setDescripcion}
          multiline
          placeholder="Breve descripción del parqueadero"
        />

        <Text style={FormularioParqueaderoStyles.label}>Capacidad Total</Text>
        <TextInput
          style={FormularioParqueaderoStyles.input}
          value={capacidadTotal}
          onChangeText={setCapacidadTotal}
          keyboardType="numeric"
          placeholder="Ej: 30"
        />
        {errors.capacidadTotal && <Text style={FormularioParqueaderoStyles.error}>{errors.capacidadTotal}</Text>}

        <Text style={FormularioParqueaderoStyles.sectionTitle}>Estado</Text>
        {['activo', 'inactivo', 'mantenimiento'].map((estadoValue) => (
          <TouchableOpacity key={estadoValue} onPress={() => setEstado(estadoValue)} style={FormularioParqueaderoStyles.radioOption}>
            <View style={FormularioParqueaderoStyles.radioCircle}>
              {estado === estadoValue && <View style={FormularioParqueaderoStyles.radioSelected} />}
            </View>
            <Text style={FormularioParqueaderoStyles.radioLabel}>{estadoValue}</Text>
          </TouchableOpacity>
        ))}
        {errors.estado && <Text style={FormularioParqueaderoStyles.error}>{errors.estado}</Text>}

        <TouchableOpacity style={FormularioParqueaderoStyles.button} onPress={handleSubmit}>
          <Text style={FormularioParqueaderoStyles.buttonText}>{submitText}</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal transparent={true} visible={dialogVisible} animationType="fade">
        <View style={FormularioParqueaderoStyles.modalBackground}>
          <View style={FormularioParqueaderoStyles.modalContainer}>
            <Text style={FormularioParqueaderoStyles.modalTitle}>Error</Text>
            <Text style={FormularioParqueaderoStyles.modalText}>{dialogMessage}</Text>
            <TouchableOpacity onPress={() => setDialogVisible(false)} style={FormularioParqueaderoStyles.modalButton}>
              <Text style={FormularioParqueaderoStyles.modalButtonText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

