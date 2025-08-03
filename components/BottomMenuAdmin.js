// components/BottomMenuCliente.js
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import MenuStyles from "../Styles/MenuStyles";

export default function BottomMenuCliente({ navigation, logout }) {
  return (
    <View style={MenuStyles.bottomMenuContainer}>
      <MenuIcon
        icon="home-outline"
        label="Inicio"
        onPress={() => navigation.navigate("DashboardAdmin")}
      />
      <MenuIcon
        icon="car-outline"
        label="Parqueaderos"
        onPress={() => navigation.navigate("RegistrarParqueadero")}
      />
      <MenuIcon
        icon="bar-chart-outline"
        label="Reportes"
        onPress={() => navigation.navigate("VerReportes")}
      />
      <MenuIcon
        icon="person-outline"
        label="Perfil"
        onPress={() => navigation.navigate("PerfilAdmin")}
      />
      <MenuIcon
        icon="help-circle-outline"
        label="Soporte"
        onPress={() => navigation.navigate("Soporte")}
      />

      <MenuIcon icon="log-out-outline" label="Salir" onPress={logout} />
    </View>
  );
}

function MenuIcon({ icon, label, onPress }) {
  return (
    <TouchableOpacity style={MenuStyles.bottomMenuItem} onPress={onPress}>
      <Ionicons name={icon} size={24} color="#344055" />
      <Text style={MenuStyles.bottomMenuLabel}>{label}</Text>
    </TouchableOpacity>
  );
}
