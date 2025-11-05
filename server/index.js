const { createServer } = require("http");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const { createSchema, createYoga } = require("graphql-yoga");

const schemaPath = path.join(process.cwd(), "server", "schema.graphql");
const typeDefs = readFileSync(schemaPath, "utf8");

const CONVERSATION_ID = "conversation-1";

const messages = [
  {
    id: "message-1",
    text: "LegendList + Relay reproduction server running",
    createdAt: new Date().toISOString(),
  },
  {
    id: "message-2",
    text: "Send a message from the app to observe optimistic updates.",
    createdAt: new Date().toISOString(),
  },
];

function toConnection(allMessages, last) {
  const effectiveLast = last ?? allMessages.length;
  const slice = allMessages.slice(
    Math.max(allMessages.length - effectiveLast, 0),
  );
  const edges = slice.map((message) => ({
    cursor: message.id,
    node: message,
  }));

  return {
    edges,
    pageInfo: {
      hasNextPage: false,
      hasPreviousPage: slice.length < allMessages.length,
      startCursor: edges[0]?.cursor ?? null,
      endCursor: edges.at(-1)?.cursor ?? null,
    },
  };
}

const schema = createSchema({
  typeDefs,
  resolvers: {
    Query: {
      conversation: () => ({ id: CONVERSATION_ID }),
    },
    Conversation: {
      feed: (_parent, args) => toConnection(messages, args.last),
    },
    Mutation: {
      postMessage: async (_parent, { input }) => {
        await new Promise((resolve) => setTimeout(resolve, 2500));

        const newMessage = {
          id: `message-${Date.now()}`,
          text: input.text,
          createdAt: new Date().toISOString(),
        };

        messages.push(newMessage);

        return {
          message: newMessage,
        };
      },
    },
  },
});

const yoga = createYoga({
  schema,
  graphqlEndpoint: "/graphql",
});

const PORT = Number(process.env.PORT ?? 4000);

createServer(yoga).listen(PORT, () => {
  console.log(
    `🚀 Yoga GraphQL server ready at http://localhost:${PORT}/graphql`,
  );
});
