import {
  NewNewsScreen,
  NewNewsScreenSkeleton,
} from "@/presentation/screens/new-news.screen";
import { Suspense } from "react";

export default function New() {
  return (
    <Suspense fallback={<NewNewsScreenSkeleton />}>
      <NewNewsScreen />
    </Suspense>
  );
}
