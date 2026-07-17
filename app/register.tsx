import { router } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Pressable,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

export default function RegisterScreen() {

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");

  const crearCuenta = async () => {

    if (
      nombre.trim() === "" ||
      correo.trim() === "" ||
      password.trim() === "" ||
      confirmarPassword.trim() === ""
    ) {

      Alert.alert("Error", "Completa todos los campos.");
      return;

    }

    if (password !== confirmarPassword) {

      Alert.alert("Error", "Las contraseñas no coinciden.");
      return;

    }

    try {

      const response = await fetch(
        "http://127.0.0.1:3000/usuarios",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            nombre,
            correo,
            password,
            fechaRegistro: new Date()
              .toISOString()
              .substring(0, 10),
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {

        Alert.alert(
          "Éxito",
          "Cuenta creada correctamente."
        );

        router.replace("/");

      } else {

        Alert.alert(
          "Error",
          data.error
        );

      }

    } catch (error) {

      console.log(error);

      Alert.alert(
        "Error",
        "No fue posible conectar con el servidor."
      );

    }

  };

  return (

    <SafeAreaView style={styles.container}>

      <View style={styles.card}>

        <Text style={styles.logo}>
          GAME RENT
        </Text>

        <Text style={styles.subtitulo}>
          Crear nueva cuenta
        </Text>

        <Text style={styles.label}>
          Nombre
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Nombre completo"
          value={nombre}
          onChangeText={setNombre}
        />

        <Text style={styles.label}>
          Correo
        </Text>

        <TextInput
          style={styles.input}
          placeholder="correo@ejemplo.com"
          autoCapitalize="none"
          keyboardType="email-address"
          value={correo}
          onChangeText={setCorreo}
        />

        <Text style={styles.label}>
          Contraseña
        </Text>

        <TextInput
          style={styles.input}
          placeholder="********"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Text style={styles.label}>
          Confirmar contraseña
        </Text>

        <TextInput
          style={styles.input}
          placeholder="********"
          secureTextEntry
          value={confirmarPassword}
          onChangeText={setConfirmarPassword}
        />

        <Pressable
          style={styles.boton}
          onPress={crearCuenta}
        >
          <Text style={styles.textoBoton}>
            Crear Cuenta
          </Text>
        </Pressable>

        <Pressable
          style={styles.botonSecundario}
          onPress={() => router.back()}
        >
          <Text style={styles.textoSecundario}>
            Volver al Login
          </Text>
        </Pressable>

      </View>

    </SafeAreaView>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#EEF3FF",
    padding: 20,
  },

  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 25,
    elevation: 8,
  },

  logo: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#2563EB",
    textAlign: "center",
  },

  subtitulo: {
    textAlign: "center",
    fontSize: 16,
    color: "#666",
    marginTop: 8,
    marginBottom: 30,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
    marginBottom: 5,
  },

  input: {
    borderWidth: 1,
    borderColor: "#D8D8D8",
    borderRadius: 10,
    backgroundColor: "#FAFAFA",
    padding: 14,
    marginBottom: 18,
    fontSize: 16,
  },

  boton: {
    backgroundColor: "#2563EB",
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 10,
  },

  textoBoton: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 17,
  },

  botonSecundario: {
    marginTop: 18,
    alignItems: "center",
  },

  textoSecundario: {
    color: "#2563EB",
    fontSize: 15,
    fontWeight: "600",
  },

});