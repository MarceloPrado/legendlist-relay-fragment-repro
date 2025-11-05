// @ts-nocheck
import { useLocalSearchParams } from "expo-router";
import { useMemo, useRef, useState } from "react";
import {
  Button,
  FlatList,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { graphql, useLazyLoadQuery } from "react-relay";
import type { legendList_ConversationQuery } from "../../src/__generated__/legendList_ConversationQuery.graphql";
import { MessageRow } from "../../src/components/message-row";
import { usePostMessage } from "../../src/hooks/use-post-message";

export default function FlatListScreen() {
  const params = useLocalSearchParams<{ text?: string }>();
  const [draft, setDraft] = useState(params.text ?? "Hello from FlatList");
  const listRef = useRef<FlatList>(null);

  const data = useLazyLoadQuery<legendList_ConversationQuery>(
    graphql`
      query flatList_ConversationQuery {
        conversation {
          id
          feed(last: 20) @connection(key: "Conversation_feed") {
            __id
            edges {
              node {
                id
                __typename
                ...messageRowFragment
              }
            }
          }
        }
      }
    `,
    {},
  );
  const connectionId = data.conversation?.feed?.__id;
  const edges = data.conversation?.feed?.edges ?? [];

  const messages = useMemo(
    () => edges.map((edge) => edge?.node).filter(Boolean),
    [edges],
  );

  const { sendMessage: postMessage, isInFlight } = usePostMessage({
    connectionId,
    onCompleted: () => {
      listRef.current?.scrollToEnd?.({ animated: true });
    },
  });

  function sendMessage() {
    postMessage(draft);
  }

  return (
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <MessageRow key={item.id} fragmentRef={item} index={index} />
        )}
        contentContainerStyle={styles.listContent}
        style={styles.list}
      />
      <View style={styles.composer}>
        <TextInput
          style={styles.input}
          value={draft}
          onChangeText={setDraft}
          placeholder="Type a message"
        />
        <Button title="Send" onPress={sendMessage} disabled={isInFlight} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    flex: 1,
    backgroundColor: "#f4f4f5",
  },
  listContent: {
    paddingBottom: 16,
  },
  composer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: "#d4d4d8",
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#d4d4d8",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
  },
});
