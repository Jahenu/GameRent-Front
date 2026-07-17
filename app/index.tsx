import AsyncStorage from "@react-native-async-storage/async-storage";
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

export default function LoginScreen() {

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const ingresar = async () => {

    if (correo.trim() === "" || password.trim() === "") {
      Alert.alert("Error", "Completa todos los campos.");
      return;
    }

    try {

      const response = await fetch("http://127.0.0.1:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          correo,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {

        // Guardar el ID del usuario
        await AsyncStorage.setItem(
          "usuarioId",
          data.usuario.id
        );

        Alert.alert(
          "Bienvenido",
          data.message
        );

        router.replace("/home");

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
          Inicia sesión para continuar
        </Text>

        <Text style={styles.label}>
          Correo electrónico
        </Text>

        <TextInput
          style={styles.input}
          placeholder="correo@ejemplo.com"
          placeholderTextColor="#999"
          keyboardType="email-address"
          autoCapitalize="none"
          value={correo}
          onChangeText={setCorreo}
        />

        <Text style={styles.label}>
          Contraseña
        </Text>

        <TextInput
          style={styles.input}
          placeholder="********"
          placeholderTextColor="#999"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Pressable
          style={styles.boton}
          onPress={ingresar}
        >
          <Text style={styles.textoBoton}>
            Ingresar
          </Text>
        </Pressable>

        <Pressable
          onPress={() => router.push("/register")}
        >
          <Text style={styles.link}>
            ¿No tienes cuenta? Crear una cuenta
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
    color: "#666",
    marginTop: 8,
    marginBottom: 35,
    fontSize: 16,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 6,
    color: "#333",
  },

  input: {
    borderWidth: 1,
    borderColor: "#D9D9D9",
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 18,
    backgroundColor: "#FAFAFA",
  },

  boton: {
    backgroundColor: "#2563EB",
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  textoBoton: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },

  link: {
    marginTop: 22,
    textAlign: "center",
    color: "#2563EB",
    fontWeight: "600",
    fontSize: 15,
  },

});