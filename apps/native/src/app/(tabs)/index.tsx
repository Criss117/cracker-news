import {
  TopNewsScreen,
  TopNewsScreenSkeleton,
} from "@/presentation/screens/top-news.screen";
import { Suspense } from "react";

export default function Index() {
  return (
    <Suspense fallback={<TopNewsScreenSkeleton />}>
      <TopNewsScreen />
    </Suspense>
  );
}
