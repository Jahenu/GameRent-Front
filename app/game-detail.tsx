import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Button, Text, View } from "react-native";

export default function GameDetailScreen() {

    const { id } = useLocalSearchParams();

    const [videojuego, setVideojuego] = useState<any>(null);

    useEffect(() => {

        const cargarVideojuego = async () => {

            try {

                const response = await fetch(
                    `http://127.0.0.1:3000/videojuego/${id}`
                );

                const data = await response.json();

                setVideojuego(data);

            } catch (error) {

                console.log(error);

            }

        };

        cargarVideojuego();

    }, [id]);

    const rentar = async () => {

        try {

            const usuarioId = await AsyncStorage.getItem("usuarioId");

            if (!usuarioId) {

                Alert.alert(
                    "Error",
                    "No hay un usuario con sesión iniciada."
                );

                return;

            }

            const hoy = new Date();

            const entrega = new Date();

            entrega.setDate(hoy.getDate() + 7);

            const response = await fetch(
                "http://127.0.0.1:3000/rentas",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        usuarioId: usuarioId,
                        titulo: videojuego.titulo,
                        videojuegoId: videojuego.id,
                        fechaRenta: hoy.toISOString().substring(0, 10),
                        fechaEntrega: entrega.toISOString().substring(0, 10),
                        estado: "Activa"
                    })
                }
            );

            const resultado = await response.json();

            if (response.ok) {

                Alert.alert(
                    "Éxito",
                    "Videojuego rentado correctamente"
                );

            } else {

                Alert.alert(
                    "Error",
                    resultado.error || "No se pudo registrar la renta"
                );

            }

        } catch (error) {

            console.log(error);

            Alert.alert(
                "Error",
                "Ocurrió un error al registrar la renta."
            );

        }

    };

    if (!videojuego) {

        return <Text>Cargando...</Text>;

    }

    return (

        <View style={{ padding: 20 }}>

            <Text
                style={{
                    fontSize: 24,
                    fontWeight: "bold"
                }}
            >
                {videojuego.titulo}
            </Text>

            <Text>
                Plataforma: {videojuego.plataforma}
            </Text>

            <Text>
                Precio: ${videojuego.precioRenta}
            </Text>

            <Text>
                Stock: {videojuego.stock}
            </Text>

            <Button
                title="Rentar"
                onPress={rentar}
            />

        </View>

    );

}