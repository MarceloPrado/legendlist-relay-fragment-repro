import { Stack } from "expo-router";
import { type ReactNode, useMemo } from "react";
import { RelayEnvironmentProvider } from "react-relay/hooks";
import { relayEnvironment } from "../src/relay/environment";

function Providers({ children }: { children: ReactNode }) {
  const environment = useMemo(() => relayEnvironment, []);
  return (
    <RelayEnvironmentProvider environment={environment}>
      {children}
    </RelayEnvironmentProvider>
  );
}

export default function RootLayout() {
  return (
    <Providers>
      <Stack>
        <Stack.Screen
          name="index"
          options={{ title: "LegendList Relay Demo" }}
        />
        <Stack.Screen
          name="scroll-view"
          options={{ title: "ScrollView Example" }}
        />
        <Stack.Screen
          name="flat-list"
          options={{ title: "FlatList Example" }}
        />
        <Stack.Screen
          name="legend-list"
          options={{ title: "LegendList Example" }}
        />
      </Stack>
    </Providers>
  );
}
