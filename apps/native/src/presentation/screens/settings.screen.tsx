import { ScrollView } from "react-native";

import { GeneralSettingsSection } from "@/presentation/sections/general-settings.section";

export function SettingsScreen() {
  return (
    // <ScrollShadow LinearGradientComponent={LinearGradient}>
    <ScrollView contentContainerClassName="mx-2">
      <GeneralSettingsSection />
      {/* <Text>{JSON.stringify(getI18n(), null, 2)}</Text> */}
    </ScrollView>
    // </ScrollShadow>
  );
}
