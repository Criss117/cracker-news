import "@/global.css";
import { Stack } from "expo-router";
import { useThemeColor } from "heroui-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { Integrations } from "@/integrations";
import { StackHeader } from "@/presentation/components/stack-header";
import { useTranslation } from "react-i18next";

function StackConfig() {
  const { t } = useTranslation();
  const [background, accent] = useThemeColor(["background", "accent"]);

  return (
    <Stack
      screenOptions={{
        animation: "slide_from_right",
        statusBarStyle: "dark",
        headerShown: false,
        contentStyle: {
          backgroundColor: background,
        },
        headerStyle: {
          backgroundColor: accent,
        },
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen
        name="[itemid]"
        options={{
          title: t("screens.new"),
          headerShown: true,
          header: StackHeader,
        }}
      />
      <Stack.Screen
        name="settings"
        options={{
          title: t("screens.settings"),
          headerShown: true,
          header: StackHeader,
        }}
      />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Integrations>
        <StackConfig />
      </Integrations>
    </GestureHandlerRootView>
  );
}
