import React, { useState } from 'react';
import { View } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { crearReserva } from '../../src/api/axiosClient';

export default function CrearReserva({ route, navigation }) {
  const { parqueaderoId } = route.params;
  const [espacioId, setEspacioId] = useState('');
  const [inicio, setInicio] = useState('');
  const [fin, setFin] = useState('');
  const [mensaje, setMensaje] = useState('');

  const reservar = async () => {
    try {
      await crearReserva({ espacio_id: espacioId, fecha_inicio: inicio, fecha_fin: fin });
      setMensaje('Reserva creada correctamente');
      navigation.goBack();
    } catch (e) {
      setMensaje(e.message || 'Error');
    }
  };

  return (
    <View style={{ padding: 16 }}>
      <TextInput label="Espacio ID" value={espacioId} onChangeText={setEspacioId} />
      <TextInput label="Inicio" value={inicio} onChangeText={setInicio} placeholder="2025-08-01 08:00" />
      <TextInput label="Fin" value={fin} onChangeText={setFin} placeholder="2025-08-01 10:00" />

      <Button onPress={reservar} mode="contained" style={{ marginTop: 16 }}>
        Reservar
      </Button>

      {mensaje !== '' && <Text style={{ marginTop: 10 }}>{mensaje}</Text>}
    </View>
  );
}
