import { BlurView } from "expo-blur";
import { StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "white" }}>
      {Array.from({ length: 12 }, (_, index) => (
        <Text key={index} style={{ fontSize: 28 }}>{`row ${index} some text`}</Text>
      ))}
      <BlurView intensity={10} style={StyleSheet.absoluteFill} />
    </View>
  );
}
