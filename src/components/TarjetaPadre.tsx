import { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import Boton from "@/components/Boton";

const PRECIO = 4000;

export default function TarjetaPadre() {
  const [cantidad, setCantidad] = useState(0);

  return (
    <View style={styles.card}>
      <Text style={styles.nombreProducto}>Toxiperro</Text>
      <Text style={styles.precio}>$ {PRECIO} COP</Text>

      <View style={styles.controles}>
        <Boton titulo="-" onPress={() => setCantidad(Math.max(0, cantidad - 1))} />
        <Text style={styles.cantidadTexto}>{cantidad}</Text>
        <Boton titulo="+" onPress={() => setCantidad(cantidad + 1)} />
      </View>

      <Text style={styles.total}>Total: $ {cantidad * PRECIO} COP</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    shadowColor: "#000000",
    shadowOpacity: 0.1,
    elevation: 3,
  },
  nombreProducto: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 5,
  },
  precio: {
    fontSize: 16,
    color: "#666",
    marginBottom: 15,
  },
  controles: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  cantidadTexto: {
    fontSize: 18,
    fontWeight: "bold",
    marginHorizontal: 10,
  },
  total: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 15,
    color: "#000000",
  },
});