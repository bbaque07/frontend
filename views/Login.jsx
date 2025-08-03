import React, { useState, useContext } from "react";
// Importar desde React Native
import { View, Image, ScrollView } from "react-native";

// Importar desde react-native-paper
import {
  Text,
  TextInput,
  Button,
  Surface,
  useTheme,
  TouchableRipple,
} from "react-native-paper";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserContext } from "../contexts/UserContext";
import { loginUsuario } from "../src/api/axiosClient";
import LoginStyles from "../Styles/LoginStyles";

const Login = ({ navigation }) => {
  const theme = useTheme();
  const { setUsuario } = useContext(UserContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const data = await loginUsuario({ email, password });

      console.log("Respuesta login completa:", data);
      console.log("Role recibido:", data.user?.role);

      const usuarioConToken = {
        ...data.user,
        token: data.token,
      };

      await AsyncStorage.setItem("token", data.token);
      await AsyncStorage.setItem("usuario", JSON.stringify(usuarioConToken));
      setUsuario(usuarioConToken);
    } catch (error) {
      alert(error.message || "Credenciales inválidas");
    }
  };

  return (
    <ScrollView
      style={LoginStyles.scroll}
      contentContainerStyle={LoginStyles.content}
    >
      <Surface style={LoginStyles.Surface}>
        <TouchableRipple onPress={() => navigation.navigate("Principal")}>
          <View style={LoginStyles.logoContainer}>
            <Image
              source={require("../assets/Logo.jpg")}
              style={LoginStyles.logo}
              resizeMode="contain"
            />
          </View>
        </TouchableRipple>
        <Text style={LoginStyles.TextLogin}>Iniciar Sesión</Text>

        <TextInput
          style={LoginStyles.ImputGmail}
          label="Correo electrónico"
          value={email}
          onChangeText={setEmail}
          mode="outlined"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TextInput
          style={LoginStyles.ImputPassword}
          label="Contraseña"
          value={password}
          onChangeText={setPassword}
          mode="outlined"
          secureTextEntry
        />

        <Button
          style={LoginStyles.BtnLogin}
          mode="contained"
          onPress={handleLogin}
        >
          Ingresar
        </Button>

        <TouchableRipple onPress={() => navigation.navigate("Registro")}>
          <Text style={LoginStyles.TextCrearCuenta}>
            ¿No tienes cuenta? Crear cuenta
          </Text>
        </TouchableRipple>
      </Surface>
    </ScrollView>
  );
};

export default Login;
