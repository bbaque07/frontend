// Importamos StyleSheet de React Native para crear estilos
import { StyleSheet } from "react-native";

// Creamos y exportamos un objeto de estilos usando StyleSheet.create
const PerfilStyles = StyleSheet.create({
  // Estilo para el contenedor principal
  container: {
    flex: 1, // Ocupa todo el espacio disponible
    backgroundColor: "#f5f5f5", // Color de fondo gris claro
  },
  
  // Estilo para el contenedor del ScrollView
  scrollContainer: {
    paddingHorizontal: 80, // Padding a los lados
    paddingTop: 50, // Padding superior
    paddingBottom: 80, // Padding inferior más grande (posiblemente para evitar que el botón quede tapado por el teclado)
  },
  
  // Estilo para las tarjetas/cards
  card: {
    padding: 20, // Espaciado interno
    marginVertical: 10, // Margen arriba y abajo
    backgroundColor: "#fff", // Fondo blanco
    borderRadius: 10, // Bordes redondeados
    elevation: 3, // Elevación para Android (sombra)
    shadowColor: "#000", // Color de sombra para iOS
    shadowOffset: { width: 0, height: 2 }, // Desplazamiento de sombra
    shadowOpacity: 0.1, // Opacidad de sombra
    shadowRadius: 3, // Radio de difuminado de sombra
  },
  
  VistaPhoto: {
    alignItems: 'center', 
    marginBottom: 20 
  },
  
  // Estilo para el input de foto (posiblemente un selector de imagen)
  ImagePhoto: {
    marginVertical: 10, // Margen arriba y abajo
  },
  
  // Estilo para el título
  title: {
    fontSize: 24, // Tamaño de fuente grande
    fontWeight: "bold", // Negrita
    color: "#344055", // Color de texto azul oscuro
    textAlign: "center", // Centrado
    marginBottom: 20, // Margen inferior
  },
  
  // Estilo para el input del nombre
  ImputName: {
    marginBottom: 20, // Margen inferior
  },
  
  // Estilo para el input del email
  ImputEmail: {
    marginBottom: 20, // Margen inferior
  },
  
  // Estilo para el botón de perfil
  btnPerfil: {
    marginTop: 20, // Margen superior
  },
});

// Exportamos los estilos para ser usados en otros componentes
export default PerfilStyles;