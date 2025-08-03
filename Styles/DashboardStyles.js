import { StyleSheet } from "react-native";

const DashboardStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scroll: {
    paddingHorizontal: 15,
    paddingTop: 20,
    paddingBottom: 80, // Espacio extra para el menú inferior
  },
  scrollDesktop: {
    paddingHorizontal: "10%", // Más margen en los lados para desktop
    paddingTop: 30,
    paddingBottom: 30,
  },
  welcome: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#344055",
    textAlign: "center",
    marginBottom: 20,
  },
  welcomeDesktop: {
    fontSize: 28,
    marginBottom: 30,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 5,
  },
  gridDesktop: {
    justifyContent: "flex-start", // Alineación diferente para desktop
  },
  cardContainer: {
    width: "48%", // Dos columnas en móvil
    height: 150,
    marginBottom: 15,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#fff",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  cardContainerDesktop: {
    width: "30%", // Tres columnas en desktop
    height: 180,
    margin: "1%",
    maxWidth: 300, // Límite máximo de ancho
  },
  card: {
    flex: 1,
    justifyContent: "flex-end", // Texto en la parte inferior
  },
  cardImage: {
    flex: 1,
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    borderRadius: 12,
  },
  cardImageDesktop: {
    resizeMode: "contain", // Para desktop usamos contain para ver la imagen completa
    backgroundColor: "#f0f0f0", // Fondo para las áreas no cubiertas por la imagen
  },
  overlay: {
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 8,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  cardText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
  },
  cardTextDesktop: {
    fontSize: 16,
  },
  menuButtonFixed: {
    alignSelf: "flex-start",
    marginBottom: 10,
  },
});

export default DashboardStyles;