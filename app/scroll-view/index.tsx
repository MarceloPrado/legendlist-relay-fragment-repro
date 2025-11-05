// @ts-nocheck
import { useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import {
  Button,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { graphql, useLazyLoadQuery, useMutation } from "react-relay";
import { MessageRow } from "@/components/MessageRow";

const ConversationQuery = graphql`
  query scrollView_ConversationQuery {
    conversation {
      id
      feed(last: 20) @connection(key: "Conversation_feed") {
        __id
        edges {
          node {
            id
            __typename
            ...MessageRowFragment
          }
        }
      }
    }
  }
`;

const PostMessageMutation = graphql`
  mutation scrollView_PostMessageMutation(
    $input: PostMessageInput!
    $connections: [ID!]!
  ) {
    postMessage(input: $input) {
      message
        @appendNode(edgeTypeName: "MessageEdge", connections: $connections) {
        id
        __typename
        ...MessageRowFragment
      }
    }
  }
`;

export default function ScrollViewScreen() {
  const params = useLocalSearchParams<{ text?: string }>();
  const [draft, setDraft] = useState(params.text ?? "Hello from ScrollView");
  const data = useLazyLoadQuery(ConversationQuery, {});
  const connectionId = data.conversation?.feed?.__id;
  const edges = data.conversation?.feed?.edges ?? [];

  const messages = useMemo(
    () => edges.map((edge) => edge?.node).filter(Boolean),
    [edges],
  );

  const [commit, isInFlight] = useMutation(PostMessageMutation);

  function sendMessage() {
    if (!draft.trim() || !connectionId) {
      return;
    }

    commit({
      variables: {
        input: { text: draft.trim() },
        connections: [connectionId],
      },
      optimisticResponse: {
        postMessage: {
          message: {
            id: `optimistic-${Date.now()}`,
            __typename: "Message",
            text: draft.trim(),
            createdAt: new Date().toISOString(),
          },
        },
      },
    });
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.messages}>
        {messages.map((node, index) => (
          <MessageRow key={node.id} fragmentRef={node} index={index} />
        ))}
      </ScrollView>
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
  messages: {
    flex: 1,
    backgroundColor: "#f4f4f5",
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
