import React, { useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { Card, Text, Button } from 'react-native-paper';
import { getMisReservas, pagarReserva } from '../../src/api/axiosClient';

export default function MisReservas() {
  const [reservas, setReservas] = useState([]);

  const cargar = async () => {
    const res = await getMisReservas();
    setReservas(res);
  };

  const pagar = async (id) => {
    await pagarReserva(id);
    cargar();
  };

  useEffect(() => {
    cargar();
  }, []);

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      {reservas.map((r) => (
        <Card key={r.id} style={{ marginVertical: 8 }}>
          <Card.Content>
            <Text>Parqueadero: {r.espacio.parqueadero.nombre}</Text>
            <Text>Desde: {r.fecha_inicio}</Text>
            <Text>Hasta: {r.fecha_fin}</Text>
            <Text>Precio: ${r.precio_total}</Text>
            <Text>Estado: {r.estado}</Text>
            {r.estado === 'pendiente' && (
              <Button onPress={() => pagar(r.id)} mode="contained" style={{ marginTop: 6 }}>
                Pagar
              </Button>
            )}
          </Card.Content>
        </Card>
      ))}
    </ScrollView>
  );
}
