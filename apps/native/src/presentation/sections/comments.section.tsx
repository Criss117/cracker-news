import { FlashList } from "@shopify/flash-list";
import { Separator } from "heroui-native";
import { useCallback, useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { View } from "react-native";

import { useFindComments } from "@/hooks/use-find-comments";
import { CommentThread } from "@/presentation/components/comment-thread";
import { Text } from "@/presentation/components/text";

interface Props {
  itemid: number;
  listHeader: React.ReactNode;
  refetchDetail?: () => void;
  isRefetchingDetail?: boolean;
}

interface HeaderComponentProps {
  listHeader: React.ReactNode;
  numOfComments: number;
}

function HeaderComponent({ listHeader, numOfComments }: HeaderComponentProps) {
  const { t } = useTranslation();

  return (
    <View className="flex gap-y-5">
      <View>{listHeader}</View>
      <View>
        <Text
          className="text-lg text-muted dark:text-muted"
          fontFamily="geist-semibold"
        >
          {numOfComments} {t("common.comments")}
        </Text>
        <Text className="text-muted text-sm dark:text-muted">
          {t("common.comments_disclaimer")}
        </Text>
        <Separator className="mt-5" />
      </View>
    </View>
  );
}

export function CommentsSection({
  itemid,
  listHeader,
  refetchDetail,
  isRefetchingDetail,
}: Props) {
  const itemHeights = useRef<number[]>([]);

  const { t } = useTranslation();
  const {
    data,
    isRefetching: isRefetchingComments,
    refetch: refetchComments,
  } = useFindComments(itemid);

  const comments = data?.children ?? [];

  const handleRefresh = useCallback(() => {
    refetchDetail?.();
    refetchComments();
  }, [refetchDetail, refetchComments]);

  const renderHeader = useCallback(
    () => (
      <HeaderComponent
        listHeader={listHeader}
        numOfComments={comments.length}
      />
    ),
    [listHeader, comments.length],
  );
  const isRefetching = isRefetchingComments || (isRefetchingDetail ?? false);

  return (
    <FlashList
      data={comments}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <CommentThread item={item} depth={0} />}
      ListHeaderComponent={renderHeader}
      ItemSeparatorComponent={() => <View className="h-4" />}
      contentContainerClassName="mt-5 gap-y-4 pb-14"
      showsVerticalScrollIndicator={false}
      ListEmptyComponent={
        <View className="flex items-center justify-center py-12">
          <Text
            className="text-muted text-center dark:text-muted"
            fontFamily="geist-thin"
          >
            {t("common.no-comments")}
          </Text>
        </View>
      }
      onRefresh={handleRefresh}
      refreshing={isRefetching}
      overrideItemLayout={(layout, item) => {
        const textLength = item.text?.length ?? 0;
        const childrenCount = item.children?.length ?? 0;

        if (textLength > 500 || childrenCount > 3) {
          layout.span = 488;
        } else {
          layout.span = 262;
        }
      }}
    />
  );
}

export function CommentsSectionSkeleton({ listHeader }: Props) {
  const comments = useMemo(
    () => Array.from({ length: 10 }).map((_, i) => i),
    [],
  );

  return (
    <FlashList
      data={comments}
      renderItem={({ item }) => <Text>Cargando {item}</Text>}
      ListHeaderComponent={() => (
        <HeaderComponent
          listHeader={listHeader}
          numOfComments={comments.length}
        />
      )}
      ItemSeparatorComponent={() => <View className="h-4" />}
      contentContainerClassName="mt-5 gap-y-4"
      showsVerticalScrollIndicator={false}
    />
  );
}
