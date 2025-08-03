import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { UserContext } from '../contexts/UserContext';

export default function DashboardSuperAdmin({ navigation }) {
  const { logout, usuario } = useContext(UserContext);
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;

  const menuItems = [
    { 
      title: 'Ver Perfil', 
      action: () => navigation.navigate(''),
      icon: 'person-outline' 
    },
    { 
      title: 'Usuarios registrados', 
      action: () => navigation.navigate('RegistroTotal'),
      icon: 'people-outline' 
    },
    { 
      title: 'Validar cuentas de dueños', 
      action: () => navigation.navigate('ValidarCuentas'),
      icon: 'checkmark-circle-outline' 
    },
    { 
      title: 'Reportes del sistema', 
      action: () => navigation.navigate('ReportesSistema'),
      icon: 'bar-chart-outline' 
    },
  ];

  return (
    <View style={styles.safeArea}>
      <ScrollView 
        contentContainerStyle={[
          styles.container,
          isMobile && styles.mobileContainer,
          isTablet && styles.tabletContainer
        ]}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Panel SuperAdmin</Text>
          <Text style={styles.subtitle}>Bienvenido, {usuario?.nombre || 'Administrador'}</Text>
        </View>

        <View style={[
          styles.gridContainer,
          !isMobile && { flexDirection: 'row', flexWrap: 'wrap' }
        ]}>
          {menuItems.map((item, index) => (
            <TouchableOpacity 
              key={index}
              style={[
                styles.button,
                !isMobile && { width: width < 1024 ? '48%' : '30%', marginHorizontal: '1%' }
              ]}
              onPress={item.action}
            >
              <Ionicons name={item.icon} size={28} color="#fff" />
              <Text style={styles.buttonText}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity 
          style={styles.logoutButton} 
          onPress={logout}
        >
          <Ionicons name="log-out-outline" size={24} color="#fff" />
          <Text style={styles.logoutText}>Cerrar Sesión</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  container: {
    padding: 24,
    paddingTop: 40,
    flexGrow: 1,
    maxWidth: 1200,
    width: '100%',
    alignSelf: 'center',
  },
  mobileContainer: {
    padding: 16,
  },
  tabletContainer: {
    padding: 20,
  },
  header: {
    marginBottom: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  gridContainer: {
    justifyContent: 'center',
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#3498db',
    padding: 20,
    marginVertical: 8,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  logoutButton: {
    backgroundColor: '#e74c3c',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginTop: 24,
    alignSelf: 'center',
    width: '80%',
    maxWidth: 300,
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});