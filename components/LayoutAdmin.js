import React, { useState, useContext } from "react";
import { View, Modal, Pressable, Text, TouchableOpacity, useWindowDimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { UserContext } from "../contexts/UserContext";
import MenuStyles from "../Styles/MenuStyles";
import BottomMenuAdmin from "../components/BottomMenuAdmin";

export default function LayoutCliente({ children }) {
  const [menuVisible, setMenuVisible] = useState(false);
  const { width } = useWindowDimensions();
  const isMobile = width < 800;
  const navigation = useNavigation();
  const { logout } = useContext(UserContext);

  const modules = [
    { title: "Dashboard", screen: "DashboardAdmin" },
    { title: "Parqueaderos", screen: "RegistrarParqueadero" },
    { title: "Reportes", screen: "VerReportes" },
    { title: "Soporte", screen: "Soporte" },
    { title: "Perfil", screen: "PerfilAdmin" },
  ];

  return (
    <View style={{ flex: 1 }}>
      {/* Botón hamburguesa visible solo en desktop */}
      {!isMobile && (
        <TouchableOpacity
          style={{
            position: "absolute",
            top: 20,
            left: 20,
            zIndex: 100,
            padding: 8,
            borderRadius: 8,
          }}
          onPress={() => setMenuVisible(true)}
        >
          <Ionicons name="menu" size={30} color="#344055" />
        </TouchableOpacity>
      )}

      {/* Contenido principal */}
      {children}

      {/* Menú lateral */}
      {!isMobile && (
        <Modal
          animationType="slide"
          transparent
          visible={menuVisible}
          onRequestClose={() => setMenuVisible(false)}
        >
          <Pressable style={MenuStyles.overlay} onPress={() => setMenuVisible(false)} />
          <View style={MenuStyles.drawer}>
            {modules.map((mod, i) => (
              <Pressable
                key={i}
                onPress={() => {
                  setMenuVisible(false);
                  navigation.navigate(mod.screen);
                }}
              >
                <Text style={MenuStyles.drawerItem}>{mod.title}</Text>
              </Pressable>
            ))}
            <Pressable onPress={logout}>
              <Text style={MenuStyles.drawerItem}>Cerrar Sesión</Text>
            </Pressable>
          </View>
        </Modal>
      )}

      {/* Menú inferior móvil */}
      {isMobile && <BottomMenuAdmin navigation={navigation} logout={logout} />}
    </View>
  );
}
