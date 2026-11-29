import type { OpenTabResponse } from "./OpenTabResponse";
import type { TabStatus } from "./TabStatus";

export interface TabSummaryResponse extends OpenTabResponse {
  status: TabStatus;
  closedAt?: string | null;
}
