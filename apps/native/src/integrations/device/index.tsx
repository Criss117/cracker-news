import { DeviceStore } from "@/lib/storage/device.store";
import { useEffect, useState } from "react";

export function DeviceProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    DeviceStore.init().then(() => {
      setIsReady(true);
    });
  }, []);

  if (!isReady) return null;

  return <>{children}</>;
}
