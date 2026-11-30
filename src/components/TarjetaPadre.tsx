import { useState } from "react";
import { StyleSheet } from "react-native";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import Boton from "@/components/Boton";

const PRECIO = 4000;

export default function TarjetaPadre() {
  const [cantidad, setCantidad] = useState(0);

  return (
    <ThemedView style={styles.card}>
      <ThemedText type="subtitle">Toxiperro</ThemedText>
      <ThemedText style={styles.precio}>$ {PRECIO} COP</ThemedText>

      <ThemedView style={styles.controles}>
        <Boton titulo="-" onPress={() => setCantidad((prev) => Math.max(0, prev - 1))} />
        <ThemedText type="smallBold">{cantidad}</ThemedText>
        <Boton titulo="+" onPress={() => setCantidad((prev) => prev + 1)} />
      </ThemedView>

      <ThemedView style={styles.resumenCard}>
        <ThemedText style={styles.resumenTitulo}>RESUMEN DEL PEDIDO</ThemedText>
        <ThemedText>Cantidad total: {cantidad}</ThemedText>
        <ThemedText>Total a pagar: $ {cantidad * PRECIO} COP</ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#4e2f68",
    backgroundColor: "#1d0736",
  },
  precio: {
    opacity: 0.7,
    marginVertical: 10
  },
  controles: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    backgroundColor: "transparent"
  },
  resumenCard: {
    marginTop: 20,
    padding: 15,
    borderRadius: 8,
    width: "100%",
    borderStyle: "dashed",
    borderWidth: 1,
    backgroundColor: "#b888f0",
    borderColor: "#572e7d"
  },
  resumenTitulo: {
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: 10
  }
});