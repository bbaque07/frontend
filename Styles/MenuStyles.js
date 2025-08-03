import { StyleSheet } from "react-native";

const MenuStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  drawer: {
    width: 250,
    backgroundColor: "#fff",
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  drawerItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderColor: "#e5e5e5",
  },
  bottomMenuContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 60,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: "#e5e5e5",
    elevation: 10, // Sombra para Android
    zIndex: 200, // Asegura que esté por encima de otros elementos
  },
  bottomMenuItem: {
    alignItems: "center",
    flex: 1, // Distribuye equitativamente el espacio
  },
  bottomMenuLabel: {
    fontSize: 12,
    color: "#344055",
    marginTop: 2,
  },
});

export default MenuStyles;