import { StyleSheet } from "react-native";

export default StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#344055",
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  Surface: {
    padding: 24,
    borderRadius: 12,
    elevation: 4,
    backgroundColor: "#fff",
    width: "100%",
    maxWidth: 400,
  },
  logoContainer: {
    marginBottom: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 20,
  },
  TextRegister: {
    fontSize: 24,
    fontWeight: "bold",
    arginBottom: 16,
    textAlign: "center",
  },
  inputName: {
    marginBottom: 16,
  },
  inputEmail: {
    marginBottom: 16,
  },
  inputPassword: {
    marginBottom: 16,
  },
  BtnRegister: {
    backgroundColor: "#031e4bff",
    paddingVertical: 1,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#ffffffff",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 3,
  },
  TextIniciarSesion: {
    marginTop: 16,
    textAlign: "center",
  },
});
