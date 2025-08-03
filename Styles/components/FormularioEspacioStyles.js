import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    gap: 16,
    padding: 16,
    marginTop: 30,
    flexGrow: 1,
    flex: 1,
  },
  TextTittle: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign:'center',
    marginTop: 16,
    color: "#000000ff",
  },
  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 4,
    padding: 10,
    fontSize: 16,
  },
  errorText: {
    color: "red",
    marginTop: 4,
  },
  estadoButton: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 4,
    padding: 10,
    justifyContent: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "#00000055",
    justifyContent: "center",
    padding: 20,
  },
  modalContent: {
    backgroundColor: "white",
    borderRadius: 8,
    maxHeight: 200,
  },
  estadoItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  estadoText: {
    fontSize: 16,
  },
  submitButton: {
    borderRadius: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 8,
    color: "#1E3A8A",
  },
  radioOption: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  radioCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#1E3A8A",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  radioSelected: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: "#1E3A8A",
  },
});
