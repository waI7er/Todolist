import { View, Text, StyleSheet } from "react-native";
import { FlatList } from "react-native";

function Flatlist() {
  return (
    <FlatList
      data={donnees}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
    />
  );
}
const donnees = [
  { id: "1", titre: "Élément 1" },
  { id: "2", titre: "Élément 2" },
  { id: "3", titre: "Élément 3" },
  // Ajoutez plus d'éléments ici
];
const ExempleFlatList = () => {
  const renderItem = ({ item }) => (
    <View>
      <Text>{item.titre}</Text>
    </View>
  );
};

export default Flatlist;
