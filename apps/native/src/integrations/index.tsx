import { FontsProvider } from "./fonts";
import { HeroUIProvider } from "./hero-ui";
import { I18NContext } from "./i18n";
import { QueryProvider } from "./query";

import "./i18n/config";

interface Props {
  children: React.ReactNode;
}

export function Integrations({ children }: Props) {
  return (
    <I18NContext>
      <QueryProvider>
        <FontsProvider>
          <HeroUIProvider>{children}</HeroUIProvider>
        </FontsProvider>
      </QueryProvider>
    </I18NContext>
  );
}
