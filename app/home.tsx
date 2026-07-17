import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function HomeScreen() {
  const [videojuegos, setVideojuegos] = useState<any[]>([]);

  useEffect(() => {
    const cargarVideojuegos = async () => {
      try {
        const response = await fetch("http://127.0.0.1:3000/videojuego");

        if (!response.ok) {
          throw new Error("Error al consultar la API");
        }

        const data = await response.json();
        setVideojuegos(data ?? []);
      } catch (error) {
        console.error(error);
      }
    };

    cargarVideojuegos();
  }, []);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>🎮 Catálogo</Text>
          <Text style={styles.subtitle}>
            Encuentra tu próximo videojuego
          </Text>
        </View>

        <TouchableOpacity
          style={styles.profileButton}
          onPress={() => router.push("/profile")}
        >
          <Text style={styles.profileText}>👤</Text>
        </TouchableOpacity>
      </View>

      {/* Buscador */}
      <TextInput
        placeholder="Buscar videojuego..."
        placeholderTextColor="#999"
        style={styles.search}
      />

      {/* Botón rentas */}
      <TouchableOpacity
        style={styles.rentasButton}
        onPress={() => router.push("/rentas")}
      >
        <Text style={styles.rentasText}>📦 Mis Rentas</Text>
      </TouchableOpacity>

      {/* Lista */}
      <FlatList
        data={videojuegos}
        keyExtractor={(item: any) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }: any) => (
          <View style={styles.card}>
            <View style={styles.topRow}>
              <Text style={styles.gameTitle}>{item.titulo}</Text>

              <Text style={styles.price}>
                ${item.precioRenta}
              </Text>
            </View>

            <Text style={styles.platform}>
              {item.plataforma}
            </Text>

            <TouchableOpacity
              style={styles.detailButton}
              onPress={() =>
                router.push({
                  pathname: "/game-detail",
                  params: {
                    id: item.id,
                  },
                })
              }
            >
              <Text style={styles.detailText}>
                Ver detalles
              </Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No hay videojuegos registrados.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F8",
    paddingHorizontal: 20,
    paddingTop: 55,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#1F2937",
  },

  subtitle: {
    color: "#6B7280",
    fontSize: 15,
    marginTop: 3,
  },

  profileButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
  },

  profileText: {
    fontSize: 22,
    color: "#FFF",
  },

  search: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 48,
    marginBottom: 15,
    elevation: 2,
  },

  rentasButton: {
    backgroundColor: "#0F766E",
    alignSelf: "flex-start",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    marginBottom: 20,
  },

  rentasText: {
    color: "#FFF",
    fontWeight: "600",
    fontSize: 15,
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 15,
    padding: 16,
    marginBottom: 15,
    elevation: 3,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  gameTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#111827",
    flex: 1,
    marginRight: 10,
  },

  price: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#16A34A",
  },

  platform: {
    marginTop: 8,
    color: "#6B7280",
    fontSize: 15,
  },

  detailButton: {
    alignSelf: "flex-end",
    backgroundColor: "#2563EB",
    marginTop: 15,
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 8,
  },

  detailText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 14,
  },

  empty: {
    textAlign: "center",
    marginTop: 50,
    color: "#888",
    fontSize: 16,
  },
});