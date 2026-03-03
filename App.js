import {
  View,
  Text,
  Platform,
  StatusBar,
  StyleSheet,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
// import { Image } from "react-native";
// import { ScrollView } from "react-native";
// import { Button } from "react-native";
// import Titre from "./components/Titre";
// import Square from "./components/Square";
// import Bug1 from "./components/Bug1";
import Rectangle from "./components/Rectangle";
import DoubleSquare from "./components/DoubleSquare";
import Presable from "./components/Presable";
import Saisie from "./components/Saisie";
// import FlatList from "./components/FlatList";
import Todolist from "./components/Todolist";

export default function App() {
  // const handlePress = () => {
  //   alert("Bouton cliqué !");
  //   console.log("Bouton cliqué !");
  // };

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top", "bottom"]}>
      <View
        style={{
          flex: 1,
          paddingTop: Platform.OS === "IOS" ? StatusBar.currentHeight : 20,
          justifyContent: "center",
          alignItems: "center",
          // // padding: 20,
          backgroundColor: "#f0ffff",
        }}
      >
        <Todolist />
        {/* <Text>Contenu visible sur iOS et Android ✅</Text> */}
        {/* <Image
          source={{
            uri: "https://fastly.picsum.photos/id/15/2500/1667.jpg?hmac=Lv03D1Y3AsZ9L2tMMC1KQZekBVaQSDc1waqJ54IHvo4",
          }}
          style={{ width: 200, height: 200, marginTop: 20, flex: 1 }}
        /> */}
        {/* <Button
          style={{
            padding: 30,
            backgroundColor: "#007BFF",
            color: "white",
            borderRadius: 5,
            justifyContent: "center",
            alignItems: "center",
            marginTop: 20,
          }}
          title="Cliquez-moi"
          onPress={handlePress}
        >
          <StatusBar style="auto" />
          Cliquez-moi
        </Button> */}

        {/* <Titre /> */}
        {/* <Square color="red" position="absolute" /> */}
        {/* <Square /> */}
        {/* <Bug1 /> */}
        {/* <Square /> */}
        {/* <Rectangle />
        <DoubleSquare />
        <Presable />
        <Saisie />
        <FlatList /> */}
      </View>
    </SafeAreaView>
  );
}
