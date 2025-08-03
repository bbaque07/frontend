// screens/DashboardCliente.js
import React, { useContext } from "react";
import { View, Text, ScrollView, ImageBackground, TouchableOpacity, useWindowDimensions } from "react-native";
import { UserContext } from "../contexts/UserContext";
import { useNavigation } from "@react-navigation/native";
import LayoutCliente from "../components/LayoutCliente";
import DashboardStyles from "../Styles/DashboardStyles";

export default function DashboardCliente() {
  const { usuario } = useContext(UserContext);
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  const isMobile = width < 800;
  const Name = usuario?.name ?? "Anónimo";

  const modules = [
    { title: "Parqueaderos", screen: "ParqueaderosCliente", image: require("../assets/Parqueadero.jpg") },
    { title: "Reservas", screen: "Reservas", image: require("../assets/Reserva.png") },
    { title: "Pagos", screen: "Pagos", image: require("../assets/Pagos.jpg") },
    { title: "Reseñas", screen: "Resenas", image: require("../assets/Reseñas.png") },
    { title: "Suscripción", screen: "Suscripcion", image: require("../assets/Suscripcion.jpg") },
    { title: "Perfil", screen: "Perfil", image: require("../assets/Perfil.png") },
  ];

  return (
    <LayoutCliente>
      <ScrollView contentContainerStyle={[DashboardStyles.scroll, !isMobile && DashboardStyles.scrollDesktop]}>
        <Text style={[DashboardStyles.welcome, !isMobile && DashboardStyles.welcomeDesktop]}>
          ¡Bienvenido, {Name}!
        </Text>
        <View style={[DashboardStyles.grid, !isMobile && DashboardStyles.gridDesktop]}>
          {modules.map((mod, index) => (
            <TouchableOpacity
              key={index}
              style={[DashboardStyles.cardContainer, !isMobile && DashboardStyles.cardContainerDesktop]}
              onPress={() => navigation.navigate(mod.screen)}
            >
              <ImageBackground
                source={mod.image}
                style={DashboardStyles.card}
                imageStyle={[DashboardStyles.cardImage, !isMobile && DashboardStyles.cardImageDesktop]}
              >
                <View style={DashboardStyles.overlay}>
                  <Text style={[DashboardStyles.cardText, !isMobile && DashboardStyles.cardTextDesktop]}>
                    {mod.title}
                  </Text>
                </View>
              </ImageBackground>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </LayoutCliente>
  );
}
