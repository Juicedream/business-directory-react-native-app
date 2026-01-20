import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={style.header}>Lets do this</Text>
    </View>
  );
}

const style = StyleSheet.create({
  header: {
    fontSize: 28,
    color: "#a66372",
    fontWeight: 'bold',
    fontFamily: 'appFont'
  }
})