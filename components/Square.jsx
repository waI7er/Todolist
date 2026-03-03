import { View, Text, StyleSheet } from "react-native";

const Square = ({
  color,
  position = "relative",
  opacity = 1,
  top = 0,
  left = 0,
}) => {
  const styles = StyleSheet.create({
    square: {
      width: 100,
      height: 100,
      backgroundColor: color || "black",
      position: position,
      // right,
      left,
      top: top,
      opacity: opacity,
    },
    text: {
      color: "white",
      fontSize: 20,
      fontWeight: "bold",
    },
  });
  return (
    <View style={styles.square}>
      {/* <Text style={styles.text}>Carré</Text> */}
    </View>
  );
};

export default Square;
