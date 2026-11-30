import TarjetaPadre from "@/components/TarjetaPadre";
import { StyleSheet } from "react-native";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { useFonts, Poppins_700Bold } from "@expo-google-fonts/poppins";

const Inicio = () => {
  const [fontsLoaded] = useFonts({
    Poppins_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.titulo}>APP PEDIDOS</ThemedText>
      <TarjetaPadre />
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20
  },
  titulo: {
    marginBottom: 20,
    textAlign: "center",
    fontFamily: "Poppins_700Bold"
  },
});

export default Inicio;