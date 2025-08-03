// Styles/DashboardAdminStyles.js
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 30,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
  },
  welcome: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#344055",
    marginBottom: 4,
    textAlign: "center",
  },
  userName: {
    fontSize: 16,
    color: "#667080",
    marginBottom: 20,
    textAlign: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: "100%",
  },
  card: {
    width: "48%",
    backgroundColor: "#fff",
    paddingVertical: 30,
    marginBottom: 18,
    borderRadius: 15,
    alignItems: "center",
    elevation: 3, // sombra android
    shadowColor: "#000", // sombra ios
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
  },
  cardText: {
    marginTop: 12,
    fontSize: 16,
    color: "#344055",
    fontWeight: "600",
    textAlign: "center",
  },
  logoutButton: {
    marginTop: 40,
    flexDirection: "row",
    backgroundColor: "#e63946",
    borderRadius: 15,
    paddingVertical: 14,
    paddingHorizontal: 30,
    alignItems: "center",
  },
  logoutText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
    marginLeft: 12,
  },
});
