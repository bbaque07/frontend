import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { 
  Text, 
  Card, 
  Chip, 
  Button, 
  Divider, 
  ActivityIndicator,
  IconButton 
} from 'react-native-paper';
import { useNavigation, useRoute } from '@react-navigation/native';
import { 
  obtenerDetalleParqueadero,
  crearReserva
} from '../../src/api/axiosClient';
import LayoutCliente from '../../components/LayoutCliente';

const DetalleParqueadero = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { parqueadero: initialData } = route.params;
  const [parqueadero, setParqueadero] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [loadingReserva, setLoadingReserva] = useState(false);
  const [selectedTarifa, setSelectedTarifa] = useState(null);

  const cargarDetallesCompletos = async () => {
    try {
      setLoading(true);
      const data = await obtenerDetalleParqueadero(parqueadero.id);
      setParqueadero(data);
    } catch (error) {
      console.error("Error cargando detalles:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!parqueadero.tarifas || !parqueadero.espacios) {
      cargarDetallesCompletos();
    }
  }, []);

  const handleReservar = async () => {
    if (!selectedTarifa) {
      alert('Por favor selecciona una tarifa');
      return;
    }

    try {
      setLoadingReserva(true);
      const reservaData = {
        parqueadero_id: parqueadero.id,
        tarifa_id: selectedTarifa.id,
        fecha_inicio: new Date().toISOString(),
        // Agregar más datos según necesites
      };
      
      const reserva = await crearReserva(reservaData);
      navigation.navigate('MisReservas', { reservaRecienCreada: reserva });
    } catch (error) {
      console.error("Error creando reserva:", error);
      alert('Error al crear reserva: ' + (error.message || 'Intenta nuevamente'));
    } finally {
      setLoadingReserva(false);
    }
  };

  if (loading) {
    return (
      <LayoutCliente>
        <View style={styles.loadingContainer}>
          <ActivityIndicator animating={true} size="large" />
        </View>
      </LayoutCliente>
    );
  }

  return (
    <LayoutCliente>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <IconButton 
            icon="arrow-left"
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          />
          <Text style={styles.title}>{parqueadero.nombre}</Text>
        </View>
        
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.statusRow}>
              <Text style={styles.subtitle}>{parqueadero.direccion}</Text>
              <Chip 
                mode="outlined"
                style={[
                  styles.statusChip,
                  parqueadero.estado === 'activo' ? styles.activo : styles.inactivo
                ]}
              >
                {parqueadero.estado === 'activo' ? 'Disponible' : 'No disponible'}
              </Chip>
            </View>
            
            <Text style={styles.description}>{parqueadero.descripcion}</Text>
            
            <View style={styles.infoContainer}>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Ocupación:</Text>
                <Text style={styles.infoValue}>
                  {parqueadero.ocupacion || '0/0'}
                </Text>
              </View>
              
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Capacidad total:</Text>
                <Text style={styles.infoValue}>
                  {parqueadero.capacidad_total}
                </Text>
              </View>
            </View>
            
            <Divider style={styles.divider} />
            
            <Text style={styles.sectionTitle}>Tipos de vehículo aceptados</Text>
            <View style={styles.tiposContainer}>
              {parqueadero.tiposVehiculo?.map((tipo, index) => (
                <Chip key={index} style={styles.tipoChip}>
                  {tipo}
                </Chip>
              ))}
            </View>
          </Card.Content>
        </Card>
        
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.sectionTitle}>Tarifas</Text>
            {parqueadero.tarifas?.length > 0 ? (
              parqueadero.tarifas.map((tarifa) => (
                <TouchableOpacity
                  key={tarifa.id}
                  style={[
                    styles.tarifaItem,
                    selectedTarifa?.id === tarifa.id && styles.tarifaSelected
                  ]}
                  onPress={() => setSelectedTarifa(tarifa)}
                >
                  <Text style={styles.tarifaTipo}>{tarifa.tipo}</Text>
                  <Text style={styles.tarifaPrecio}>${tarifa.precio} / {tarifa.unidad}</Text>
                </TouchableOpacity>
              ))
            ) : (
              <Text style={styles.noTarifas}>No hay tarifas disponibles</Text>
            )}
          </Card.Content>
        </Card>
        
        {parqueadero.estado === 'activo' && (
          <Button
            mode="contained"
            onPress={handleReservar}
            loading={loadingReserva}
            disabled={loadingReserva || !selectedTarifa}
            style={styles.reservarButton}
          >
            Reservar ahora
          </Button>
        )}
      </ScrollView>
    </LayoutCliente>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 32,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  backButton: {
    marginRight: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    flex: 1,
  },
  card: {
    marginBottom: 16,
    borderRadius: 8,
    elevation: 2,
    backgroundColor: 'white',
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    flex: 1,
  },
  statusChip: {
    height: 28,
  },
  activo: {
    backgroundColor: '#e8f5e9',
    borderColor: '#2e7d32',
  },
  inactivo: {
    backgroundColor: '#ffebee',
    borderColor: '#c62828',
  },
  description: {
    fontSize: 14,
    color: '#444',
    marginBottom: 12,
  },
  infoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  infoItem: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '500',
  },
  divider: {
    marginVertical: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  tiposContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tipoChip: {
    marginRight: 8,
    marginBottom: 8,
  },
  tarifaItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  tarifaSelected: {
    backgroundColor: '#e3f2fd',
    borderRadius: 4,
  },
  tarifaTipo: {
    fontSize: 15,
    fontWeight: '500',
  },
  tarifaPrecio: {
    fontSize: 15,
    color: '#1976d2',
    fontWeight: 'bold',
  },
  noTarifas: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    paddingVertical: 12,
  },
  reservarButton: {
    marginTop: 16,
    borderRadius: 8,
    paddingVertical: 6,
  },
});

export default DetalleParqueadero;