import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

const TodoItem = ({ item, onDelete }) => (
  <View style={styles.item}>
    <Text style={styles.itemText}>{item.name}</Text>
    <TouchableOpacity
      onPress={() => onDelete(item.id)}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      <Text style={styles.deleteText}>X</Text>
    </TouchableOpacity>
  </View>
);

export default function Todolist() {
  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState([]);

  const handleAddTask = () => {
    if (!task.trim()) return;
    const newTask = { id: Date.now().toString(), name: task };
    setTaskList((prevList) => [...prevList, newTask]);
    setTask("");
  };

  const deleteTask = (id) => {
    setTaskList((prevList) => prevList.filter((item) => item.id !== id));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.flex1}
      >
        <View style={styles.container}>
          <Text style={styles.headerTitle}>LISTE DES TÂCHES</Text>

          {/* Section Saisie */}
          <View style={styles.inputSection}>
            <TextInput
              style={styles.textInput}
              placeholder="Ajouter une tâche..."
              placeholderTextColor="#999"
              value={task}
              onChangeText={setTask}
              onSubmitEditing={handleAddTask}
            />
            <TouchableOpacity style={styles.addBtn} onPress={handleAddTask}>
              <Text style={styles.addBtnText}>+</Text>
            </TouchableOpacity>
          </View>

          {/* Section Liste */}
          <FlatList
            data={taskList}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <TodoItem item={item} onDelete={deleteTask} />
            )}
            ListEmptyComponent={
              <Text style={styles.emptyText}>Aucune tâche pour le moment.</Text>
            }
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex1: { flex: 1 },
  safeArea: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  container: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "900",
    letterSpacing: 1,
    marginVertical: 25,
    marginLeft: 20,
    color: "#000",
  },

  inputSection: {
    flexDirection: "row",
    height: 65,
    borderBottomWidth: 2,
    borderTopWidth: 2,
    borderColor: "#000",
    backgroundColor: "#F9F9F9",
  },
  textInput: {
    flex: 1,
    paddingHorizontal: 20,
    fontSize: 16,
    color: "#000",
  },
  addBtn: {
    width: 75,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  addBtnText: {
    color: "#FFF",
    fontSize: 32,
    fontWeight: "300",
  },

  // List section
  listContent: {
    paddingBottom: 40,
  },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 22,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
  },
  itemText: {
    fontSize: 18,
    color: "#333",
    flex: 1,
  },
  deleteText: {
    color: "#FF0000",
    fontWeight: "bold",
    fontSize: 18,
    marginLeft: 10,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 50,
    color: "#999",
    fontSize: 16,
    fontStyle: "italic",
  },
});
