import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarSesion = async () => {
      const token = await AsyncStorage.getItem('token');
      const data = await AsyncStorage.getItem('usuario');
      if (token && data) {
        setUsuario(JSON.parse(data));
      }
      setCargando(false);
    };
    cargarSesion();
  }, []);

  const logout = async () => {
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('usuario');
    setUsuario(null);
  };

  return (
    <UserContext.Provider value={{ usuario, setUsuario, logout, cargando }}>
      {children}
    </UserContext.Provider>
  );
};
