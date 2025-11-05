import { StyleSheet, Text, View } from "react-native";
import { graphql, useFragment } from "react-relay";
import type { messageRowFragment$key } from "../__generated__/messageRowFragment.graphql";

export function MessageRow({
  fragmentRef,
  index,
}: {
  fragmentRef: messageRowFragment$key;
  index: number;
}) {
  const data = useFragment(
    graphql`
    fragment messageRowFragment on Message {
      id
      text
      createdAt
    }
  `,
    fragmentRef,
  );

  if (!data) {
    console.error("This should never happen, but due to LegendList's internal, it does.")
    return null;
  }

  return (
    <View style={styles.row}>
      <Text style={styles.meta}>
        #{index + 1} • {new Date(data.createdAt).toLocaleTimeString()}
      </Text>
      <Text style={styles.text}>{data.text}</Text>
      <Text style={styles.id}>id: {data.id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: "#d4d4d8",
    backgroundColor: "#fff",
    gap: 6,
  },
  meta: {
    fontSize: 12,
    color: "#6b7280",
  },
  text: {
    fontSize: 16,
  },
  id: {
    fontSize: 11,
    color: "#9ca3af",
  },
});
