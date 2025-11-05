import { Link } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

export default function HomeScreen() {
  const [text, setText] = useState("Hello from the optimistic mutation!");

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>LegendList vs ScrollView</Text>
      <Text style={styles.paragraph}>
        This Expo app demonstrates the optimistic fragment issue we see when
        using Relay with LegendList. Use the navigation links below to compare
        the two implementations.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Mutation Text</Text>
        <Text style={styles.paragraph}>
          Both screens reuse the same Relay mutation. Update the message text
          before navigating to easily spot the optimistic entry.
        </Text>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Message text"
          style={styles.input}
        />
        <Text style={styles.hint}>
          The screen components read this text via the router params so you can
          tweak it once.
        </Text>
      </View>

      <Link
        href={{ pathname: "/scroll-view", params: { text } }}
        style={styles.link}
      >
        Open ScrollView Example
      </Link>
      <Link
        href={{ pathname: "/legend-list", params: { text } }}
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
