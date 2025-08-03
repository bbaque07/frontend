import React, { useEffect, useState, useContext } from 'react';
import { ScrollView, ActivityIndicator, View, Image, TouchableOpacity, Alert } from 'react-native';
import { Text, TextInput, Button, Surface, useTheme, IconButton } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';
import { UserContext } from '../../contexts/UserContext';
import { obtenerPerfil, actualizarPerfil } from '../../src/api/axiosClient';
import PerfilStyles from '../../Styles/PerfilStyles';
import LayoutCliente from '../../components/LayoutCliente';

export default function Perfil() {
  const theme = useTheme();
  const { logout } = useContext(UserContext);

  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [fotoBase64, setFotoBase64] = useState('');
  const [loading, setLoading] = useState(true);

  const cargarPerfil = async () => {
    try {
      const data = await obtenerPerfil();
      setNombre(data.name || '');
      setEmail(data.email || '');
      setTelefono(data.phone || '');
      setFotoBase64(data.photo || '');
    } catch (error) {
      alert(error.message || 'Error al cargar perfil');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarPerfil();
  }, []);

  const seleccionarImagen = async () => {
    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
      base64: true,
    });

    if (!resultado.canceled) {
      const base64 = resultado.assets[0].base64;
      setFotoBase64(`data:image/jpeg;base64,${base64}`);
    }
  };

  const eliminarImagen = () => {
    Alert.alert('Eliminar Foto', '¿Estás seguro que deseas eliminar la foto?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', onPress: () => setFotoBase64('') },
    ]);
  };

  const guardarCambios = async () => {
    try {
      await actualizarPerfil({ phone: telefono, photo: fotoBase64 });
      alert('Perfil actualizado correctamente');
    } catch (error) {
      alert(error.message || 'Error al actualizar perfil');
    }
  };

  if (loading) {
    return <ActivityIndicator size="large" style={{ marginTop: 100 }} />;
  }

  return (
    <LayoutCliente>
      <ScrollView
        contentContainerStyle={PerfilStyles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <Surface style={PerfilStyles.card}>
          <Text style={PerfilStyles.title}>Perfil de Usuario</Text>

          {/* Imagen de perfil */}
          <View style={PerfilStyles.VistaPhoto}>
            <TouchableOpacity onPress={seleccionarImagen}>
              {fotoBase64 ? (
                <Image
                  source={{ uri: fotoBase64 }}
                  style={{
                    width: 100,
                    height: 100,
                    borderRadius: 50,
                    borderWidth: 2,
                    borderColor: theme.colors.primary,
                  }}
                />
              ) : (
                <View
                  style={{
                    width: 100,
                    height: 100,
                    borderRadius: 50,
                    backgroundColor: '#ccc',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <Text>Subir Foto</Text>
                </View>
              )}
            </TouchableOpacity>
            {fotoBase64 !== '' && (
              <IconButton
                icon="delete"
                size={20}
                onPress={eliminarImagen}
                style={{ marginTop: 5 }}
              />
            )}
          </View>

          <TextInput
            label="Nombre"
            value={nombre}
            mode="outlined"
            disabled
            style={PerfilStyles.ImputName}
          />

          <TextInput
            label="Correo"
            value={email}
            mode="outlined"
            disabled
            style={PerfilStyles.ImputEmail}
          />

          <TextInput
            label="Número de Teléfono"
            value={telefono}
            onChangeText={setTelefono}
            mode="outlined"
            style={PerfilStyles.ImputPhone}
            keyboardType="phone-pad"
          />

          <Button
            style={PerfilStyles.btnPerfil}
            mode="contained"
            onPress={guardarCambios}
          >
            Guardar Cambios
          </Button>
        </Surface>
      </ScrollView>
    </LayoutCliente>
  );
}
