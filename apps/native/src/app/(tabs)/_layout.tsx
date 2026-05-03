import { Tabs } from "expo-router";
import { useThemeColor } from "heroui-native";
import { useTranslation } from "react-i18next";

import { SCREEN_HEADER_HEIGHT } from "@/lib/contansts";
import { SectionsHeader } from "@/presentation/components/sections-header";
import { MaterialIcons } from "@/presentation/components/whit-uniwind";

export default function TabsLayout() {
  const { t } = useTranslation();
  const [background, accent] = useThemeColor(["background", "accent"]);

  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: accent,
          height: SCREEN_HEADER_HEIGHT,
        },
        headerShadowVisible: false,
        sceneStyle: {
          backgroundColor: background,
        },
        tabBarStyle: {
          backgroundColor: background,
          shadowColor: accent,
        },
        tabBarActiveTintColor: accent,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerTitle: () => <SectionsHeader section="top" />,
          tabBarIcon: ({ size, color }) => (
            <MaterialIcons name="trending-up" size={size} color={color} />
          ),
          title: t("screens.top"),
        }}
      />
      <Tabs.Screen
        name="new"
        options={{
          headerTitle: () => <SectionsHeader section="new" />,
          tabBarIcon: ({ size, color }) => (
            <MaterialIcons name="access-time" size={size} color={color} />
          ),
          title: t("screens.new"),
        }}
      />
      <Tabs.Screen
        name="ask"
        options={{
          headerTitle: () => <SectionsHeader section="ask" />,
          tabBarIcon: ({ size, color }) => (
            <MaterialIcons name="question-answer" size={size} color={color} />
          ),
          title: t("screens.ask"),
        }}
      />
    </Tabs>
  );
}
