import { type NativeStackHeaderProps } from "@react-navigation/native-stack";
import { useRouter } from "expo-router";
import { PressableFeedback } from "heroui-native";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SCREEN_HEADER_HEIGHT } from "@/lib/contansts";
import { shortenText } from "@/lib/utils";
import { Text } from "@/presentation/components/text";
import { MaterialIcons } from "@/presentation/components/whit-uniwind";

export function StackHeader({ options }: NativeStackHeaderProps) {
  const router = useRouter();
  const { top } = useSafeAreaInsets();

  const handleBackPress = async () => {
    router.back();
  };

  return (
    <View
      className="bg-accent"
      style={{
        height: SCREEN_HEADER_HEIGHT,
      }}
    >
      <View
        style={{ marginTop: top }}
        className="flex-1 flex justify-center mx-5"
      >
        <View className="flex flex-row gap-x-5 items-center">
          <PressableFeedback onPress={handleBackPress}>
            <MaterialIcons name="arrow-back" color="white" size={24} />
          </PressableFeedback>

          <Text
            className="text-white"
            variants={{
              size: "h6",
            }}
            fontFamily="geist-bold"
          >
            {shortenText(options.title || "News", 18)}
          </Text>
        </View>
      </View>
    </View>
  );
}
