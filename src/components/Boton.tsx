import { Text, StyleSheet, TouchableOpacity } from "react-native";

type Props = {
  titulo: string;
  onPress: () => void;
};

export default function Boton({ titulo, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.boton} onPress={onPress}>
      <Text style={styles.textoBoton}>{titulo}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  boton: {
    backgroundColor: '#572e7d',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },
  textoBoton: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
});