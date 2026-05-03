import {
  AsksScreen,
  AsksScreenSkeleton,
} from "@/presentation/screens/asks.screen";
import { Suspense } from "react";

export default function Ask() {
  return (
    <Suspense fallback={<AsksScreenSkeleton />}>
      <AsksScreen />
    </Suspense>
  );
}
