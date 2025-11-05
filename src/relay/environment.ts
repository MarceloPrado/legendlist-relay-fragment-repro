import { Environment, Network, RecordSource, Store } from "relay-runtime";

const GRAPHQL_URL =
  process.env.EXPO_PUBLIC_GRAPHQL_URL ?? "http://localhost:4000/graphql";

async function fetchGraphQL(
  operation: any,
  variables: Record<string, unknown>,
) {
  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify({
      query: operation.text,
      variables,
    }),
  });

  const json = await response.json();
  if (json.errors) {
    console.error("GraphQL errors", json.errors);
  }
  return json;
}

export const relayEnvironment = new Environment({
  network: Network.create(fetchGraphQL),
  store: new Store(new RecordSource()),
});
