import i18n, { changeLocalLanguage } from "@/integrations/i18n/config";
import { ControlField, ListGroup, Select, Separator } from "heroui-native";
import { Fragment, useState } from "react";
import { useTranslation } from "react-i18next";

import { getLanguage, type Language, LANGUAGES } from "@/lib/contansts";
import { MaterialIcons } from "@/presentation/components/whit-uniwind";
import { Uniwind, useUniwind } from "uniwind";

type SelectValue = {
  value: string;
  label: string;
};

export function GeneralSettingsSection() {
  const { theme } = useUniwind();
  const { t } = useTranslation();
  const [value, setValue] = useState<SelectValue>(getLanguage(i18n.language));

  const handleChange = (value?: SelectValue) => {
    if (!value) return;

    setValue(value);
    changeLocalLanguage(value.value as Language);
  };

  const toggleTheme = () => {
    Uniwind.setTheme(theme === "dark" ? "light" : "dark");
  };

  const isDarkMode = theme === "dark";

  return (
    <ListGroup>
      <ControlField
        isSelected={isDarkMode}
        onSelectedChange={toggleTheme}
        className="flex-row items-center gap-3 py-4 px-4"
      >
        <MaterialIcons name="dark-mode" size={18} className="dark:text-muted" />
        <ListGroup.ItemContent>
          <ListGroup.ItemTitle>{t("settings.appearance")}</ListGroup.ItemTitle>
          <ListGroup.ItemDescription>
            {isDarkMode ? t("settings.dark-mode") : t("settings.light-mode")}
          </ListGroup.ItemDescription>
        </ListGroup.ItemContent>
        <ControlField.Indicator />
      </ControlField>
      <Separator className="mx-4" />
      <ListGroup.Item>
        <ListGroup.ItemPrefix>
          <MaterialIcons
            name="language"
            size={18}
            className="dark:text-muted"
          />
        </ListGroup.ItemPrefix>
        <ListGroup.ItemContent>
          <ListGroup.ItemTitle>{t("settings.language")}</ListGroup.ItemTitle>
          <ListGroup.ItemDescription>{value.label}</ListGroup.ItemDescription>
        </ListGroup.ItemContent>
        <ListGroup.ItemSuffix className="flex-1">
          <Select value={value} onValueChange={handleChange}>
            <Select.Trigger className="">
              <Select.Value placeholder="Select one" />
              <Select.TriggerIndicator />
            </Select.Trigger>
            <Select.Portal>
              <Select.Overlay />
              <Select.Content
                presentation="popover"
                placement="bottom"
                align="end"
              >
                <Select.ListLabel className="mb-2">
                  {t("settings.select-language")}
                </Select.ListLabel>
                {LANGUAGES.map((state, index) => (
                  <Fragment key={state.value}>
                    <Select.Item value={state.value} label={state.label} />
                    {index < LANGUAGES.length - 1 && <Separator />}
                  </Fragment>
                ))}
              </Select.Content>
            </Select.Portal>
          </Select>
        </ListGroup.ItemSuffix>
      </ListGroup.Item>
    </ListGroup>
  );
}
