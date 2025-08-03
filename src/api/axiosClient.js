import axios from "axios";
import Constants from "expo-constants";
import AsyncStorage from "@react-native-async-storage/async-storage";


const baseURL = Constants.expoConfig.extra.API_BASE_URL;

const axiosClient = axios.create({
  baseURL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

export const registrarUsuario = async ({ nombre, email, password }) => {
  try {
    const response = await axiosClient.post("/register", {
      nombre,
      email,
      password,
    });
    return response.data;
  } catch (error) {
    if (error.response?.data) {
      throw error.response.data;
    }
    throw { message: "Error de red o servidor" };
  }
};

export const loginUsuario = async ({ email, password }) => {
  try {
    const response = await axiosClient.post("/login", { email, password });
    return response.data;
  } catch (error) {
    if (error.response?.data) {
      throw error.response.data;
    }
    throw { message: "Error al iniciar sesión" };
  }
};

export const obtenerPerfil = async () => {
  try {
    const token = await AsyncStorage.getItem("token");
    const response = await axiosClient.get("/perfil", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (error.response?.data) {
      throw error.response.data;
    }
    throw { message: "Error al obtener perfil" };
  }
};

export const actualizarPerfil = async (datos) => {
  try {
    const token = await AsyncStorage.getItem("token");
    const response = await axiosClient.put("/perfil", datos, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (error.response?.data) {
      throw error.response.data;
    }
    throw { message: "Error al actualizar perfil" };
  }
};

//-------------------------------------------------------------------------------------

export const obtenerParqueaderos = async () => {
  const token = await AsyncStorage.getItem("token");
  const response = await axiosClient.get('/parqueaderos-publico', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const crearParqueadero = async (data) => {
  const token = await AsyncStorage.getItem("token");
  const response = await axiosClient.post('/parqueaderos', data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const actualizarParqueadero = async (id, data) => {
  const token = await AsyncStorage.getItem("token");
  const response = await axiosClient.put(`/parqueaderos/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const eliminarParqueadero = async (id) => {
  const token = await AsyncStorage.getItem("token");
  const response = await axiosClient.delete(`/parqueaderos/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

//-------------------------------------------------------------------------------------


export const obtenerEspacios = async (parqueaderoId) => {
  try {
    const token = await AsyncStorage.getItem("token");
    const response = await axiosClient.get(`/parqueaderos/${parqueaderoId}/espacios`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data; // Aquí esperamos que el backend devuelva un array de espacios
  } catch (error) {
    if (error.response?.data) throw error.response.data;
    throw { message: "Error al obtener espacios" };
  }
};


export const crearEspacio = async (parqueaderoId, datos) => {
  try {
    const token = await AsyncStorage.getItem("token");
    const response = await axiosClient.post(`/parqueaderos/${parqueaderoId}/espacios`, datos, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (error.response?.data) throw error.response.data;
    throw { message: "Error al crear espacio" };
  }
};


export const actualizarEspacio = async (id, data) => {
  const token = await AsyncStorage.getItem("token");
  const res = await axiosClient.put(`/espacios/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const eliminarEspacio = async (id) => {
  const token = await AsyncStorage.getItem("token");
  const res = await axiosClient.delete(`/espacios/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

//-------------------------------------------------------------------------------------



// En tu archivo axiosClient.js, agrega estas funciones:

export const obtenerParqueaderosPublicos = async (filtros = {}) => {
  try {
    const token = await AsyncStorage.getItem("token");
    const response = await axiosClient.get('/parqueaderos-publico', {
      params: filtros,
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  } catch (error) {
    console.error("Error obteniendo parqueaderos públicos:", error);
    throw error;
  }
};

export const obtenerDetalleParqueadero = async (id) => {
  try {
    const token = await AsyncStorage.getItem("token");
    const response = await axiosClient.get(`/parqueaderos/${id}/completo`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  } catch (error) {
    console.error("Error obteniendo detalle de parqueadero:", error);
    throw error;
  }
};


export const obtenerTodosParqueaderos = () => {
  return axios.get('/parqueaderos'); // Usa el endpoint privado
}










export const obtenerTarifas = async (parqueaderoId) => {
  const token = await AsyncStorage.getItem("token");
  const res = await axiosClient.get(`/parqueaderos/${parqueaderoId}/tarifas`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const crearTarifa = async (parqueaderoId, datos) => {
  const token = await AsyncStorage.getItem("token");
  const res = await axiosClient.post(`/parqueaderos/${parqueaderoId}/tarifas`, datos, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const actualizarTarifa = async (id, datos) => {
  const token = await AsyncStorage.getItem("token");
  const res = await axiosClient.put(`/tarifas/${id}`, datos, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const eliminarTarifa = async (id) => {
  const token = await AsyncStorage.getItem("token");
  await axiosClient.delete(`/tarifas/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const toggleEstadoTarifa = async (id) => {
  const token = await AsyncStorage.getItem("token");
  const res = await axiosClient.patch(`/tarifas/${id}/estado`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

//-------------------------------------------------------------------------------------


export const obtenerUsuarios = async () => {
  const token = await AsyncStorage.getItem("token");
  const response = await axiosClient.get("/usuarios", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};


export const actualizarUsuario = async (id, data) => {
  const token = await AsyncStorage.getItem("token");
  const response = await axiosClient.put(`/usuarios/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const eliminarUsuario = async (id) => {
  const token = await AsyncStorage.getItem("token");
  // console.log("TOKEN AL ELIMINAR:", token);
  const response = await axiosClient.delete(`/usuarios/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};


export const crearUsuario = async (data) => {
  const token = await AsyncStorage.getItem("token");
  const response = await axiosClient.post(`/usuarios`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};


export default axiosClient;
