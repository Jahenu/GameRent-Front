import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function RentalsScreen() {

  const [rentas, setRentas] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const cargarRentas = async () => {

      try {

        const usuarioId = await AsyncStorage.getItem("usuarioId");

        console.log("Usuario ID:", usuarioId);

        if (!usuarioId) {
          Alert.alert("Error", "No se encontró el usuario que inició sesión.");
          return;
        }

        
        console.log("usuarioId guardado:", usuarioId);

        const response = await fetch(
          `http://127.0.0.1:3000/rentas/usuarios/${usuarioId}`
        );

        const texto = await response.text();

        console.log("Status:", response.status);
        console.log("Respuesta:", texto);

        if (!response.ok) {
          Alert.alert("Error", texto);
          return;
        }

        const data = JSON.parse(texto);

        setRentas(data ?? []);

      } catch (error: any) {

        console.log(error);

        Alert.alert(
          "Error",
          error.message ?? "Error desconocido"
        );

      } finally {

        setLoading(false);

      }

    };

    cargarRentas();

  }, []);

  if (loading) {

    return (

      <SafeAreaView style={styles.container}>

        <ActivityIndicator
          size="large"
          color="#2563EB"
        />

      </SafeAreaView>

    );

  }

  return (

    <SafeAreaView style={styles.container}>

      <Text style={styles.titulo}>
        Mis Rentas
      </Text>

      <FlatList
        data={rentas}
        keyExtractor={(item, index) => item.id ?? index.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (

          <View style={styles.card}>

            <Text style={styles.gameTitle}>
              {item.titulo}
            </Text>

            <View style={styles.linea}>
              <Text style={styles.label}>ID:</Text>
              <Text style={styles.valor}>{item.videojuegoId}</Text>
            </View>

            <View style={styles.linea}>
              <Text style={styles.label}>Fecha renta:</Text>
              <Text style={styles.valor}>{item.fechaRenta}</Text>
            </View>

            <View style={styles.linea}>
              <Text style={styles.label}>Fecha entrega:</Text>
              <Text style={styles.valor}>{item.fechaEntrega}</Text>
            </View>

            <View style={styles.estadoContainer}>
              <Text style={styles.estado}>
                {item.estado}
              </Text>
            </View>

          </View>

        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>
              No tienes rentas registradas.
            </Text>
          </View>
        }
      />

    </SafeAreaView>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#EEF3FF",
    padding: 20,
  },

  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#2563EB",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    marginBottom: 15,
    elevation: 4,
  },

  gameTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1E3A8A",
    marginBottom: 15,
  },

  linea: {
    flexDirection: "row",
    marginBottom: 8,
  },

  label: {
    width: 130,
    fontWeight: "bold",
    color: "#444",
  },

  valor: {
    flex: 1,
    color: "#666",
  },

  estadoContainer: {
    marginTop: 12,
    alignSelf: "flex-start",
    backgroundColor: "#DCFCE7",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  estado: {
    color: "#15803D",
    fontWeight: "bold",
  },

  empty: {
    marginTop: 80,
    alignItems: "center",
  },

  emptyText: {
    color: "#666",
    fontSize: 17,
  },

});