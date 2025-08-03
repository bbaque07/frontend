import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Animated,
  Picker,
  Dimensions,
} from "react-native";
import {
  obtenerUsuarios,
  actualizarUsuario,
  eliminarUsuario,
  crearUsuario,
} from "../../src/api/axiosClient";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");
const isMobile = width < 600; // Consideramos móvil si el ancho es menor a 600px

const RegistroTotal = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [filteredUsuarios, setFilteredUsuarios] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "cliente",
  });
  const fadeAnim = useState(new Animated.Value(0))[0];

  const cargarUsuarios = async () => {
    try {
      setLoading(true);
      const data = await obtenerUsuarios();
      setUsuarios(data);
      setFilteredUsuarios(data);
    } catch (error) {
      Alert.alert(
        "Error al obtener usuarios",
        error.message || "Inténtalo más tarde"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim() === "") {
      setFilteredUsuarios(usuarios);
    } else {
      const filtered = usuarios.filter((user) =>
        user.name.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredUsuarios(filtered);
    }
  };

  const handleUpdate = async (id, updatedFields) => {
    try {
      await actualizarUsuario(id, updatedFields);
      cargarUsuarios();
      setEditingUser(null);
    } catch (error) {
      Alert.alert(
        "Error al actualizar",
        error.message || "Inténtalo más tarde"
      );
    }
  };

  const handleDelete = async (id) => {
    try {
      await eliminarUsuario(id);
      cargarUsuarios();
    } catch (error) {
      Alert.alert(
        "Error al eliminar",
        error.message || "Inténtalo más tarde"
      );
    }
  };

  const handleCreate = async () => {
    try {
      await crearUsuario(newUser);
      setNewUser({ name: "", email: "", password: "", role: "cliente" });
      cargarUsuarios();
    } catch (error) {
      Alert.alert("Error al crear", error.message || "Inténtalo más tarde");
    }
  };

  useEffect(() => {
    cargarUsuarios();
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <Text style={styles.title}>Gestión de Usuarios</Text>

      {/* Barra de búsqueda */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#888" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar por nombre..."
          value={searchQuery}
          onChangeText={handleSearch}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => handleSearch("")}>
            <Ionicons name="close" size={20} color="#888" />
          </TouchableOpacity>
        )}
      </View>

      {/* Contenedor de contenido */}
      <View style={[styles.contentContainer, isMobile && styles.contentContainerMobile]}>
        {/* Lista de usuarios */}
        <View style={[styles.listContainer, isMobile && styles.listContainerMobile]}>
          <FlatList
            data={filteredUsuarios}
            keyExtractor={(item) => item.id.toString()}
            refreshing={loading}
            onRefresh={cargarUsuarios}
            renderItem={({ item }) => (
              <View style={styles.card}>
                {editingUser === item.id ? (
                  <>
                    <TextInput
                      style={styles.input}
                      value={item.name}
                      onChangeText={(text) =>
                        setUsuarios((prev) =>
                          prev.map((u) =>
                            u.id === item.id ? { ...u, name: text } : u
                          )
                        )
                      }
                    />
                    <TextInput
                      style={styles.input}
                      value={item.email}
                      onChangeText={(text) =>
                        setUsuarios((prev) =>
                          prev.map((u) =>
                            u.id === item.id ? { ...u, email: text } : u
                          )
                        )
                      }
                    />
                    <TextInput
                      style={styles.input}
                      value={item.role}
                      onChangeText={(text) =>
                        setUsuarios((prev) =>
                          prev.map((u) =>
                            u.id === item.id ? { ...u, role: text } : u
                          )
                        )
                      }
                    />
                    <TouchableOpacity
                      style={styles.button}
                      onPress={() =>
                        handleUpdate(item.id, {
                          name: item.name,
                          email: item.email,
                          role: item.role,
                          phone: item.phone || "",
                          photo: item.photo || "",
                        })
                      }
                    >
                      <Text style={styles.buttonText}>Guardar</Text>
                    </TouchableOpacity>
                  </>
                ) : (
                  <>
                    <Text style={styles.userText}>👤 {item.name}</Text>
                    <Text style={styles.userInfo}>📧 {item.email}</Text>
                    <Text style={styles.userInfo}>🛡 Rol: {item.role}</Text>
                    <View style={styles.actions}>
                      <TouchableOpacity
                        style={[styles.button, styles.editButton]}
                        onPress={() => setEditingUser(item.id)}
                      >
                        <Text style={styles.buttonText}>Editar</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.button, styles.deleteButton]}
                        onPress={() => handleDelete(item.id)}
                      >
                        <Text style={styles.buttonText}>Eliminar</Text>
                      </TouchableOpacity>
                    </View>
                  </>
                )}
              </View>
            )}
          />
        </View>

        {/* Formulario de creación */}
        <View style={[styles.formContainer, isMobile && styles.formContainerMobile]}>
          <View style={styles.card}>
            <Text style={styles.subtitle}>➕ Crear Nuevo Usuario</Text>
            <TextInput
              style={styles.input}
              placeholder="Nombre"
              value={newUser.name}
              onChangeText={(text) => setNewUser({ ...newUser, name: text })}
            />
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={newUser.email}
              onChangeText={(text) => setNewUser({ ...newUser, email: text })}
            />
            <TextInput
              style={styles.input}
              placeholder="Contraseña"
              secureTextEntry
              value={newUser.password}
              onChangeText={(text) => setNewUser({ ...newUser, password: text })}
            />
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={newUser.role}
                onValueChange={(value) => setNewUser({ ...newUser, role: value })}
                style={styles.picker}
              >
                <Picker.Item label="Cliente" value="cliente" />
                <Picker.Item label="Admin" value="admin" />
                <Picker.Item label="Superadmin" value="superadmin" />
              </Picker>
            </View>
            <TouchableOpacity style={styles.button} onPress={handleCreate}>
              <Text style={styles.buttonText}>Crear</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Animated.View>
  );
};

export default RegistroTotal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f7f9fc",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 16,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#444",
    marginBottom: 12,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 16,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 48,
    fontSize: 16,
    color: "#333",
  },
  contentContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  contentContainerMobile: {
    flexDirection: "column",
  },
  listContainer: {
    flex: 1,
    marginRight: 8,
  },
  listContainerMobile: {
    marginRight: 0,
    marginBottom: 16,
  },
  formContainer: {
    flex: 1,
    marginLeft: 8,
  },
  formContainerMobile: {
    marginLeft: 0,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  input: {
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    padding: 12,
    marginVertical: 6,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  pickerContainer: {
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    overflow: "hidden",
  },
  picker: {
    height: 48,
    color: "#333",
    fontSize: 16,
  },
  userText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  userInfo: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  button: {
    backgroundColor: "#007bff",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: "center",
    flex: 1,
    marginHorizontal: 4,
  },
  editButton: {
    backgroundColor: "#28a745",
  },
  deleteButton: {
    backgroundColor: "#dc3545",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});