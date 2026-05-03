import { Card, cn } from "heroui-native";
import { memo, useCallback, useMemo, useState } from "react";
import { View } from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";

import { CommentContent } from "@/presentation/components/comment-thread/comment-content";
import { CommentHeader } from "@/presentation/components/comment-thread/comment-header";
import type { StoryComment } from "@/hooks/use-find-comments";

interface CommentThreadProps {
  item: StoryComment;
  depth: number;
}

function getDepthColor(depth: number): string {
  const colors = [
    "border-accent",
    "border-success",
    "border-warning",
    "border-danger",
    "border-muted",
  ];

  return colors[depth % colors.length];
}

export const CommentThread = memo(function CommentThread({
  item,
  depth,
}: CommentThreadProps) {
  const children = item.children ?? [];
  const childrenCount = children.length;
  const hasChildren = childrenCount > 0;

  const [collapsed, setCollapsed] = useState(true);

  const handleCollapse = useCallback(() => {
    if (!hasChildren) return;
    setCollapsed((prev) => !prev);
  }, [hasChildren]);

  const borderColor = useMemo(() => getDepthColor(depth), [depth]);

  const animatedContentStyle = useAnimatedStyle(() => ({
    opacity: withTiming(collapsed ? 0 : 1, { duration: 200 }),
    transform: [
      {
        translateY: withTiming(collapsed ? -8 : 0, { duration: 200 }),
      },
    ],
  }));

  return (
    <View className={cn("flex gap-y-3", depth > 0 && "pl-2")}>
      <Card
        variant={depth === 0 ? "default" : "secondary"}
        className={cn(
          "overflow-hidden",
          depth > 0 && `border-l-2 ${borderColor}`,
        )}
      >
        <Card.Header>
          <CommentHeader
            author={item.by ?? "Unknown"}
            createdAt={new Date(item.createdAt ?? 0)}
            replyCount={childrenCount}
            isCollapsed={collapsed}
            onToggle={handleCollapse}
            hasChildren={hasChildren}
          />
        </Card.Header>
        <Card.Body>
          <CommentContent text={item.text ?? ""} />
        </Card.Body>
      </Card>
      {!collapsed && hasChildren ? (
        <Animated.View style={animatedContentStyle} className="flex gap-y-2">
          {children.map((child) => (
            <CommentThread key={child.id} item={child} depth={depth + 1} />
          ))}
        </Animated.View>
      ) : null}
    </View>
  );
});
