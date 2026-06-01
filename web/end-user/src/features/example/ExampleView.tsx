import { useTranslation } from "react-i18next";

import { useItems } from "./queries.ts";

export function ExampleView() {
  const { t } = useTranslation();
  const { data, isLoading } = useItems();

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center p-8">
        <p className="text-on-surface-variant">{t("app.loading")}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <h1 className="font-heading text-2xl font-semibold text-on-surface">
        {t("example.title")}
      </h1>
      {data?.data.map((item) => (
        <div key={item.id} className="rounded-lg border border-outline bg-surface p-4">
          <h2 className="font-medium text-on-surface">{item.name}</h2>
          {item.description && (
            <p className="mt-1 text-sm text-on-surface-variant">{item.description}</p>
          )}
        </div>
      ))}
    </div>
  );
}
