import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text } from "react-native";

export default function HomeScreen() {

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>LegendList vs ScrollView vs FlatList</Text>
      <Text style={styles.paragraph}>
        This Expo app demonstrates the optimistic fragment issue we see when
        using Relay with LegendList. Use the navigation links below to compare
        the implementations.
      </Text>


      <Link
        href={{ pathname: "/scroll-view", params: { text: "Hello from ScrollView" } }}
        style={styles.link}
      >
        Open ScrollView Example
      </Link>
      <Link
        href={{ pathname: "/flat-list", params: { text: "Hello from FlatList" } }}
        style={styles.link}
      >
        Open FlatList Example
      </Link>
      <Link
        href={{ pathname: "/legend-list", params: { text: "Hello from LegendList" } }}
        style={styles.link}
      >
        Open LegendList Example
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    gap: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 22,
  },
  card: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#ccc",
    padding: 16,
    gap: 12,
    backgroundColor: "#fff",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
  },
  hint: {
    fontSize: 12,
    color: "#666",
  },
  link: {
    fontSize: 18,
    color: "#2563eb",
    fontWeight: "600",
  },
});
