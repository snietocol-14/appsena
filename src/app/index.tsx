import TarjetaPadre from "@/components/TarjetaPadre";
import { View, Text, StyleSheet } from "react-native";

const Inicio = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>App Pedidos</Text>
      <TarjetaPadre />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
});

export default Inicio;