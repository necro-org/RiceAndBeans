import { Armchair } from "lucide-react";

import { formatTableName } from "@utils/table";

interface StoreTableBadgeProps {
  tableName: string;
}

export default function StoreTableBadge({ tableName }: StoreTableBadgeProps) {
  return (
    <span className="bg-primary text-paper flex max-w-full items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold">
      <Armchair className="size-3.5 shrink-0" />
      <span className="truncate">{formatTableName(tableName)}</span>
    </span>
  );
}
