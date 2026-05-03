import * as WebBrowser from "expo-web-browser";
import { PressableFeedback } from "heroui-native";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Linking, View } from "react-native";

import { HACKER_NEWS_WEB_URL } from "@/lib/contansts";
import { ArticleHtmlRenderer } from "@/presentation/components/render-html";
import { Text } from "@/presentation/components/text";
import { MaterialIcons } from "@/presentation/components/whit-uniwind";
import type { StorySummary } from "@/hooks/use-find-stories";

interface Props {
  item: StorySummary;
}

export function ItemDetailSection({ item }: Props) {
  const { t } = useTranslation();
  const [canOpenExternally, setCanOpenExternally] = useState(false);

  const openHnOriginal = async () => {
    const url = new URL(HACKER_NEWS_WEB_URL + "/item");
    url.searchParams.set("id", item.id.toString());

    Linking.openURL(url.toString());
  };

  const openInnerBrowser = async () => {
    if (!item.url) {
      openHnOriginal();
      return;
    }

    WebBrowser.openBrowserAsync(item.url);
  };

  const openExternalBrowser = async () => {
    const url = item.url;

    if (!url || !canOpenExternally) {
      openHnOriginal();
      return;
    }

    Linking.openURL(url);
  };

  useEffect(() => {
    (async () => {
      const url = item.url;

      if (!url) return;

      const supported = await Linking.canOpenURL(url);

      setCanOpenExternally(supported);
    })();
  }, [item.url]);

  return (
    <View className="flex gap-y-5">
      <View className="w-1/2">
        <PressableFeedback onPress={openHnOriginal}>
          <Text
            className="text-sm text-accent dark:text-accent"
            fontFamily="geist-medium"
          >
            {t("common.view_on_hn")}
          </Text>
        </PressableFeedback>
      </View>
      {/* Header */}
      <View className="flex gap-y-2">
        <View className="flex flex-row gap-x-2">
          <PressableFeedback onPress={openInnerBrowser} className="flex-1">
            <Text
              variants={{
                size: "h2",
              }}
              className="underline"
            >
              {item.title}
            </Text>
          </PressableFeedback>
          <PressableFeedback onPress={openExternalBrowser}>
            <MaterialIcons
              name="travel-explore"
              size={28}
              className="text-black"
            />
          </PressableFeedback>
        </View>
        <View className="flex flex-row items-center gap-2 flex-wrap">
          <View className="bg-accent/20 w-12 h-6 flex flex-row items-center justify-center rounded-md">
            <MaterialIcons
              name="arrow-drop-up"
              className="text-accent"
              size={18}
            />
            <Text className="text-accent text-sm">{item.score}</Text>
          </View>
          <Text className="text-muted">
            {t("common.by")}{" "}
            <Text fontFamily="geist-semibold" className="text-black">
              {item.by}
            </Text>
          </Text>
          <MaterialIcons name="trip-origin" size={4} />
          {item.time && (
            <Text className="text-muted text-sm">
              {new Date(item.time).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </Text>
          )}
        </View>
      </View>

      {/* Body */}
      <View>{item.text && <ArticleHtmlRenderer html={item.text} />}</View>
    </View>
  );
}
