// components/BottomMenuCliente.js
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import MenuStyles from "../Styles/MenuStyles";

export default function BottomMenuCliente({ navigation, logout }) {
  return (
    <View style={MenuStyles.bottomMenuContainer}>
      <MenuIcon icon="home-outline" label="Inicio" onPress={() => navigation.navigate("Dashboard")} />
      <MenuIcon icon="calendar-outline" label="Reservas" onPress={() => navigation.navigate("Reservas")} />
      <MenuIcon icon="card-outline" label="Pagos" onPress={() => navigation.navigate("Pagos")} />
      <MenuIcon icon="person-outline" label="Perfil" onPress={() => navigation.navigate("Perfil")} />
      <MenuIcon icon="car-outline" label="Parqueaderos" onPress={() => navigation.navigate("ParqueaderosCliente")} />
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
