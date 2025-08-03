import { StyleSheet } from "react-native";

const ParqueaderosStyles = StyleSheet.create({
 container: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  filtrosButton: {
    padding: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  filtrosButtonText: {
    color: '#333',
    fontWeight: '600',
  },
  filtrosContainer: {
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  filtroGroup: {
    marginBottom: 16,
  },
  filtroLabel: {
    fontWeight: "600",
    marginBottom: 8,
    fontSize: 14,
    color: "#555",
  },
  filtroInput: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    fontSize: 14,
  },
  opcionesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  opcionBoton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: "#e0e0e0",
    marginRight: 8,
    marginBottom: 8,
  },
  opcionBotonSeleccionado: {
    backgroundColor: "#4CAF50",
  },
  opcionTexto: {
    fontSize: 13,
    color: "#333",
  },
  opcionTextoSeleccionado: {
    color: "white",
  },
  limpiarBoton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  limpiarTexto: {
    fontSize: 13,
    color: "#2196F3",
    textDecorationLine: "underline",
  },
  // En tus estilos:
estadoMantenimiento: {
  color: "#FFA500", // Color naranja para mantenimiento
},
  rangoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  rangoInput: {
    flex: 1,
    minWidth: 100,
    marginHorizontal: 4,
  },
  rangoSeparador: {
    marginHorizontal: 8,
    color: "#666",
    fontSize: 14,
  },
  accionesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  accionButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  limpiarButton: {
    backgroundColor: '#f0f0f0',
  },
  aplicarButton: {
    backgroundColor: '#4CAF50',
  },
  accionButtonText: {
    fontWeight: '600',
    color: '#333',
  },
  listaContent: {
    paddingBottom: 20,
  },
  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: 12,
  },
  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    marginRight: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 4,
    color: "#333",
  },
  cardSubtitle: {
    fontSize: 12,
    color: "#666",
    marginBottom: 8,
  },
  cardInfoRow: {
    flexDirection: "row",
    marginBottom: 3,
    alignItems: "center",
  },
  cardInfoLabel: {
    fontSize: 11,
    color: "#666",
    marginRight: 4,
  },
  cardInfoValue: {
    fontSize: 11,
    fontWeight: "600",
    color: "#333",
  },
  estadoActivo: {
    color: "#4CAF50",
  },
  estadoInactivo: {
    color: "#f44336",
  },
  loader: {
    marginTop: 50,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: "#f44336",
    marginBottom: 16,
    textAlign: "center",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 16,
  },
});

export default ParqueaderosStyles;