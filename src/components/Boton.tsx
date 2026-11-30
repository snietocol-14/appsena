import { Text, StyleSheet, TouchableOpacity } from "react-native";

export default function Boton() {
  return (
    <TouchableOpacity style={styles.boton}>
      <Text>Aumentar</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  boton: {
    flex: 1,
    backgroundColor: "#9835d1",
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
});
