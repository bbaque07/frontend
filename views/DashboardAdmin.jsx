import React, { useContext } from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { UserContext } from "../contexts/UserContext";
import { useNavigation } from "@react-navigation/native";
import DashboardAdminStyles from "../Styles/DashboardAdminStyles.js";
import LayoutAdmin from "../components/LayoutAdmin.js";

export default function DashboardAdmin() {
  const { logout, usuario } = useContext(UserContext);
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  const isMobile = width < 800;

  // Módulos para Admin (incluyendo los que el cliente tiene)
  const modules = [
    {
      title: "Registrar Parqueaderos",
      icon: "car-outline",
      screen: "RegistrarParqueadero",
    },
    { title: "Ver Reportes", icon: "bar-chart-outline", screen: "VerReportes" },
    { title: "Soporte", icon: "help-circle-outline", screen: "Soporte" },
    {
      title: "Perfil",
      icon: "person-outline",
      screen: "PerfilAdmin",
    },
  ];

  return (
    <LayoutAdmin>
      <ScrollView contentContainerStyle={DashboardAdminStyles.container}>
      <Text style={DashboardAdminStyles.welcome}>Panel de Administración</Text>
      <Text style={DashboardAdminStyles.userName}>¡Hola, {usuario?.name ?? "Admin"}!</Text>

      <View style={DashboardAdminStyles.grid}>
        {modules.map((mod, index) => (
          <TouchableOpacity
            key={index}
            style={DashboardAdminStyles.card}
            onPress={() => navigation.navigate(mod.screen)}
            activeOpacity={0.7}
          >
            <Ionicons name={mod.icon} size={36} color="#344055" />
            <Text style={DashboardAdminStyles.cardText}>{mod.title}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={DashboardAdminStyles.logoutButton} onPress={logout}>
        <Ionicons name="log-out-outline" size={32} color="#fff" />
        <Text style={DashboardAdminStyles.logoutText}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </ScrollView>
    </LayoutAdmin>
  );
}