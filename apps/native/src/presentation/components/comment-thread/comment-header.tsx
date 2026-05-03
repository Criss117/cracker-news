import { formatTimeAgo, getInitials } from "@/lib/utils";
import { Text } from "@/presentation/components/text";
import { Avatar } from "heroui-native";
import { memo } from "react";
import { View } from "react-native";
import { Pressable } from "react-native-gesture-handler";
import { cn } from "tailwind-variants";

interface CommentHeaderProps {
  author: string;
  createdAt: Date;
  replyCount: number;
  isCollapsed: boolean;
  onToggle: () => void;
  hasChildren: boolean;
}

export const CommentHeader = memo(function CommentHeader({
  author,
  createdAt,
  replyCount,
  isCollapsed,
  onToggle,
  hasChildren,
}: CommentHeaderProps) {
  return (
    <View className="flex-row items-center justify-between px-4 pt-4">
      <View className="flex-row items-center gap-3 flex-1">
        <Avatar size="sm" color="accent" alt={author}>
          <Avatar.Fallback>{getInitials(author)}</Avatar.Fallback>
        </Avatar>

        <View className="flex-1">
          <Text
            className="text-sm font-semibold"
            fontFamily="geist-semibold"
            numberOfLines={1}
          >
            {author}
          </Text>

          <Text className="text-xs text-muted" fontFamily="geist-thin">
            {formatTimeAgo(createdAt)}
          </Text>
        </View>
      </View>

      <Pressable onPress={onToggle} disabled={!hasChildren}>
        <View
          className={cn(
            "flex-row items-center gap-1 px-3 py-1.5 rounded-full",
            hasChildren ? "bg-surface-secondary" : "bg-transparent",
          )}
        >
          {hasChildren ? (
            <>
              <Text
                className="text-xs text-muted font-medium"
                fontFamily="geist-medium"
              >
                {replyCount}
              </Text>

              <Text
                className={cn(
                  "text-xs",
                  isCollapsed ? "rotate-0" : "rotate-180",
                )}
              >
                ▼
              </Text>
            </>
          ) : null}
        </View>
      </Pressable>
    </View>
  );
});
