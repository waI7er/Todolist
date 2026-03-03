import { View, Text } from "react-native";
import { StyleSheet } from "react-native";
const Titre = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Mon titre</Text>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0ffff",
  },
  titre: {
    fontSize: 24,
    fontWeight: "bold",
    color: "blue",
  },
});
export default Titre;
