// Styles/Admin/TarifaStyles.js
import { StyleSheet } from "react-native";

const TarifaStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },

  header: {
    marginBottom: 16,
 alignItems: 'center',
  },

  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
  },

  titleName: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#6200ee",
  },

  subtitle: {
    fontSize: 14,
    color: "#666",
  },

  addButton: {
    marginBottom: 16,
    borderRadius: 8,
  },

  surfaceCard: {
    elevation: 2,
    padding: 16,
    marginBottom: 12,
    borderRadius: 10,
    backgroundColor: "white",
  },

  textTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
    color: "#222",
  },

  text: {
    fontSize: 14,
    marginBottom: 2,
    color: "#555",
  },

  estadoChip: {
    alignSelf: "flex-start",
    marginVertical: 8,
  },

  estadoActivo: {
    borderColor: "#4caf50",
    backgroundColor: "#e8f5e9",
  },

  estadoInactivo: {
    borderColor: "#f44336",
    backgroundColor: "#ffebee",
  },

  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },

  actionButton: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 6,
  },

  listContent: {
    paddingBottom: 60,
  },

  emptyList: {
    alignItems: "center",
    marginTop: 40,
  },

  noParqueaderoContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
});

export default TarifaStyles;
