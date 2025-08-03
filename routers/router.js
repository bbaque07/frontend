import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ActivityIndicator } from "react-native";

import Login from "../views/Login";
import Registro from "../views/Registro";
import Dashboard from "../views/Dashboard"; 
import Perfil from "../views/cliente/Perfil";
import DashboardAdmin from "../views/DashboardAdmin";
import DashboardSuperAdmin from "../views/DashboardSuperAdmin";
import RegistroTotal from "../views/superadmin/RegistroTotal";
import Principal from "../views/Principal";

import RegistrarParqueadero from "../views/admin/RegistrarParqueadero";
import CrearParqueadero from "../views/admin/CrearParqueadero";
import EditarParqueadero from "../views/admin/EditarParqueadero";

import Espacios from "../views/admin/Espacios";
import CrearEspacio from "../views/admin/CrearEspacio";
import EditarEspacio from "../views/admin/EditarEspacio";


import { UserContext } from "../contexts/UserContext";

import Tarifas from "../views/admin/Tarifas";
import CrearTarifa from "../views/admin/CrearTarifa";
import EditarTarifa from "../views/admin/EditarTarifa";

import CrearReserva from "../views/cliente/CrearReserva";
import MisReservas from "../views/cliente/MisReservas";
import ParqueaderosCliente from "../views/cliente/ParqueaderosCliente";
import DetalleParqueadero from "../views/cliente/DetalleParqueadero";

const Stack = createNativeStackNavigator();

export default function Router() {
  const { usuario, cargando } = useContext(UserContext);

  if (cargando) {
    return <ActivityIndicator size="large" style={{ marginTop: 100 }} />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!usuario ? (
          <>
            <Stack.Screen name="Principal" component={Principal} />
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Registro" component={Registro} />
          </>
        ) : usuario.role === "superadmin" ? (
          <>
            <Stack.Screen
              name="DashboardSuperAdmin"
              component={DashboardSuperAdmin}
            />
            <Stack.Screen name="Perfil" component={Perfil} />
            <Stack.Screen name="RegistroTotal" component={RegistroTotal} />
          </>
        ) : usuario.role === "admin" ? (
          <>
            <Stack.Screen name="DashboardAdmin" component={DashboardAdmin} />
            <Stack.Screen name="Perfil" component={Perfil} />
            <Stack.Screen
              name="RegistrarParqueadero"
              component={RegistrarParqueadero}
            />
            <Stack.Screen
              name="CrearParqueadero"
              component={CrearParqueadero}
            />
            <Stack.Screen
              name="EditarParqueadero"
              component={EditarParqueadero}
            />
            <Stack.Screen name="Espacios" component={Espacios} />
            <Stack.Screen name="CrearEspacio" component={CrearEspacio} />
            <Stack.Screen name="EditarEspacio" component={EditarEspacio} />

            <Stack.Screen name="Tarifas" component={Tarifas} />
            <Stack.Screen name="CrearTarifa" component={CrearTarifa} />
            <Stack.Screen name="EditarTarifa" component={EditarTarifa} />
          </>
        ) : (
          <>
            <Stack.Screen name="Dashboard" component={Dashboard} />
            <Stack.Screen name="Perfil" component={Perfil} />
            <Stack.Screen name="MisReservas" component={MisReservas} />
            <Stack.Screen name="CrearReserva" component={CrearReserva} />
            <Stack.Screen name="ParqueaderosCliente" component={ParqueaderosCliente} />
            <Stack.Screen name="DetalleParqueadero" component={DetalleParqueadero} />
            
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
