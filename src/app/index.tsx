import TarjetaPadre from "@/components/TarjetaPadre";
import { StyleSheet } from "react-native";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";

const Inicio = () => {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.titulo}>App Sena</ThemedText>
      <TarjetaPadre />
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  titulo: {
    marginBottom: 20,
    textAlign: "center",
  },
});

export default Inicio;