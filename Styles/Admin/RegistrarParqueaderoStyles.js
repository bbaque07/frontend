// Styles/DashboardAdminStyles.js
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    marginTop:55,
  },
  searchBar: {
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
    backgroundColor: "#fff",
  },
  filterContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 16,
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: "#e0e0e0",
  },
  filterButtonActive: {
    backgroundColor: "#6200ee",
  },
  filterText: {
    color: "#333",
    fontWeight: "bold",
  },
  addButton: {
    backgroundColor: "#6200ee",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 16,
  },
  buttonEspacio: {
    color:'"#000000ff"',
    fontWeight: "bold",
  },
   buttonTarifa: {
    fontWeight: "bold",
    color:'"#000000ff"',
  },
   buttonUser: {
    fontWeight: "bold",
    color:'"#000000ff"',
  },
  actionEspacio: {
    flex: 1,
    backgroundColor: "#002fffff",
    padding: 8,
    borderRadius: 8,
    alignItems: "center",
    marginHorizontal: 4,
  },
  actionTarifa: {
    flex: 1,
    backgroundColor: "#ff5100e0",
    padding: 8,
    borderRadius: 8,
    alignItems: "center",
    marginHorizontal: 4,
  },
  actionUser: {
    flex: 1,
    backgroundColor: "#6200ffff",
    padding: 8,
    borderRadius: 8,
    alignItems: "center",
    marginHorizontal: 4,
  },
  listContainer: {
    paddingBottom: 16,
  },
  card: {
    backgroundColor: "#fff",
    marginVertical: 8,
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  cardNombre: {
    fontSize: 14,
    color: "#333",
  },
  cardSubtitle: {
    fontSize: 14,
    color: "#666",
  },
  cardContent: {
    marginBottom: 8,
  },
  descripcion: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  ocupacion: {
    fontSize: 14,
    color: "#333",
    fontWeight: "bold",
    marginBottom: 8,
  },
  tipoVehiculo: {
    fontSize: 14,
    color: "#333",
    marginBottom: 8,
  },
  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  cardActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  actionTextButton: {
    padding: 8,
  },
  actionText: {
    color: "#6200ee",
    fontWeight: "bold",
  },
  deleteText: {
    color: "#d32f2f",
    fontWeight: "bold",
    padding: 8,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
    marginBottom: 16,
    textAlign: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    width: "80%",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  modalText: {
    fontSize: 14,
    color: "#666",
    marginBottom: 16,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  modalButton: {
    padding: 8,
    marginLeft: 8,
  },
  deleteButton: {
    backgroundColor: "#d32f2f",
    borderRadius: 8,
  },
  modalButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
