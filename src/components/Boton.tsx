import { Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRef } from "react";

type Props = {
  titulo: string;
  onPress: () => void;
};

export default function Boton({ titulo, onPress }: Props) {
  const ultimoToque = useRef(0);

  const manejarToque = () => {
    const ahora = Date.now();
    if (ahora - ultimoToque.current < 200) return;
    ultimoToque.current = ahora;
    onPress();
  };
  return (
    <TouchableOpacity style={styles.boton} onPress={manejarToque}>
      <Text style={styles.textoBoton}>{titulo}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  boton: {
    backgroundColor: "#572e7d",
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
