import AsyncStorage from "@react-native-async-storage/async-storage";
import { getLocales } from "expo-localization";
import { useEffect, useState } from "react";
import { View } from "react-native";

import i18n from "@/integrations/i18n/config";
import { DEFAULT_LANGUAGE, STORAGE_KEYS } from "@/lib/contansts";
import { Text } from "@/presentation/components/text";

export function I18NContext({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const loadLanguage = async () => {
      const storedLanguage = await AsyncStorage.getItem(STORAGE_KEYS.LANGUAGE);

      if (storedLanguage) {
        await i18n.changeLanguage(storedLanguage);
        setIsReady(true);
        return;
      }

      const systemLanguage = getLocales()[0]?.languageCode;

      const isSupported = i18n.languages.includes(systemLanguage ?? "");

      const languageToUse = isSupported
        ? systemLanguage
        : DEFAULT_LANGUAGE.value;

      await i18n.changeLanguage(languageToUse ?? DEFAULT_LANGUAGE.value);
      setIsReady(true);
    };

    loadLanguage();
  }, []);

  if (!isReady) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text>Loading...</Text>
      </View>
    );
  }

  return <>{children}</>;
}
