import React, { useState } from "react";
import { ScrollView, Image, View } from "react-native";
import {
  Text,
  TextInput,
  Button,
  useTheme,
  Surface,
  TouchableRipple,
} from "react-native-paper";
import { registrarUsuario } from "../src/api/axiosClient";
import RegistroStyles from "../Styles/RegistroStyles";

const Registro = ({ navigation }) => {
  const theme = useTheme();
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegistro = async () => {
    try {
      await registrarUsuario({ nombre, email, password });
      alert("Registro exitoso");
      navigation.navigate("Login");
    } catch (error) {
      if (error.errors) {
        const mensajes = Object.values(error.errors).flat().join("\n");
        alert(`Errores de validación:\n${mensajes}`);
      } else {
        alert(error.message || "Error al registrar");
      }
    }
  };

  return (
    <ScrollView
      style={RegistroStyles.scroll}
      contentContainerStyle={RegistroStyles.content}
    >
      <Surface style={RegistroStyles.Surface}>
        <TouchableRipple onPress={() => navigation.navigate("Principal")}>
          <View style={RegistroStyles.logoContainer}>
            <Image
              source={require("../assets/Logo.jpg")}
              style={RegistroStyles.logo}
              resizeMode="contain"
            />
          </View>
        </TouchableRipple>
        <Text style={RegistroStyles.TextRegister}>Crear Cuenta</Text>

        <TextInput
          style={RegistroStyles.inputName}
          label="Nombre completo"
          value={nombre}
          onChangeText={setNombre}
          mode="outlined"
        />

        <TextInput
          style={RegistroStyles.inputEmail}
          label="Correo electrónico"
          value={email}
          onChangeText={setEmail}
          mode="outlined"
          keyboardType="email-address"
        />

        <TextInput
          style={RegistroStyles.inputPassword}
          label="Contraseña"
          value={password}
          onChangeText={setPassword}
          mode="outlined"
          secureTextEntry
        />

        <Button
          style={RegistroStyles.BtnRegister}
          mode="contained"
          onPress={handleRegistro}
        >
          Registrar
        </Button>

        <TouchableRipple onPress={() => navigation.goBack()}>
          <Text style={RegistroStyles.TextIniciarSesion}>
            ¿Ya tienes cuenta? Iniciar sesión
          </Text>
        </TouchableRipple>
      </Surface>
    </ScrollView>
  );
};

export default Registro;
