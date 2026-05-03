import { memo, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { View } from "react-native";
import { Pressable } from "react-native-gesture-handler";

import { COMMENT_PREVIEW_LENGTH } from "@/lib/contansts";
import { ArticleHtmlRenderer } from "@/presentation/components/render-html";
import { Text } from "@/presentation/components/text";

interface CommentContentProps {
  text: string;
}

export const CommentContent = memo(function CommentContent({
  text,
}: CommentContentProps) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);
  const isLong = text.length > COMMENT_PREVIEW_LENGTH;

  const previewText = useMemo(() => {
    if (!isLong || expanded) return text;
    return `${text.slice(0, COMMENT_PREVIEW_LENGTH)}...`;
  }, [text, expanded, isLong]);

  return (
    <View className="pt-3 px-4 pb-4">
      <ArticleHtmlRenderer html={previewText} />
      {isLong ? (
        <Pressable onPress={() => setExpanded((prev) => !prev)}>
          <View className="pt-2">
            <Text className="text-sm text-accent" fontFamily="geist-medium">
              {expanded ? t("common.show-less") : t("common.show-more")}
            </Text>
          </View>
        </Pressable>
      ) : null}
    </View>
  );
});
