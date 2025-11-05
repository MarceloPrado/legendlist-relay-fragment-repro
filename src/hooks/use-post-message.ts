import { graphql, useMutation } from "react-relay";
import type { usePostMessage_PostMessageMutation } from "src/__generated__/usePostMessage_PostMessageMutation.graphql";

interface UsePostMessageOptions {
  connectionId: string | null | undefined;
  onCompleted?: () => void;
}

export function usePostMessage({
  connectionId,
  onCompleted,
}: UsePostMessageOptions) {
  const [commit, isInFlight] =
    useMutation<usePostMessage_PostMessageMutation>(graphql`
    mutation usePostMessage_PostMessageMutation(
        $input: PostMessageInput!
        $connections: [ID!]!
    ) {
        postMessage(input: $input) {
        message
            @appendNode(edgeTypeName: "MessageEdge", connections: $connections) {
            id
            __typename
            ...messageRowFragment
        }
        }
    }
`);

  function sendMessage(text: string) {
    if (!text.trim() || !connectionId) {
      return;
    }

    commit({
      variables: {
        input: { text: text.trim() },
        connections: [connectionId],
      },
      optimisticResponse: {
        postMessage: {
          message: {
            id: `optimistic-${Date.now()}`,
            __typename: "Message",
            text: text.trim(),
            createdAt: new Date().toISOString(),
          },
        },
      },
      onCompleted,
    });
  }

  return { sendMessage, isInFlight };
}
