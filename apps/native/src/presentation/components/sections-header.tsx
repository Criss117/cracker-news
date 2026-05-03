import { Link } from "expo-router";
import { useTranslation } from "react-i18next";
import { View } from "react-native";

import { Text } from "@/presentation/components/text";
import { MaterialIcons } from "@/presentation/components/whit-uniwind";

interface Props {
  section: "ask" | "new" | "top";
}

const SECTION = {
  ask: {
    icon: "question-answer",
  },
  new: {
    icon: "access-time",
  },
  top: {
    icon: "trending-up",
  },
} as const;

export function SectionsHeader({ section }: Props) {
  const { t } = useTranslation();
  const { icon } = SECTION[section];

  return (
    <View className="flex items-center justify-between flex-row w-full">
      <View className="flex flex-row items-center gap-x-2">
        <MaterialIcons name={icon} size={24} color="white" />
        <Text
          variants={{
            size: "h6",
          }}
          fontFamily="geist-bold"
          className="text-white"
        >
          {t(`screens.${section}`)}
        </Text>
      </View>

      <View>
        <Link
          href={{
            pathname: "/settings",
          }}
        >
          <MaterialIcons name="settings" size={24} color="white" />
        </Link>
      </View>
    </View>
  );
}
