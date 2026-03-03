import { View, Text, StyleSheet } from "react-native";
import Square from "./Square";

function DoubleSquare() {
  return (
    <>
      <Square color="blue" position="absolute" />
      <Square
        color="purple"
        position="absolute"
        opacity={0.5}
        top={50}
        left={50}
      />
    </>
  );
}

export default DoubleSquare;
