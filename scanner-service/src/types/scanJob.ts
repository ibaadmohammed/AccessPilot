
export interface ScanJob {
  jobId: string;
  url: string;
  requestedAt: string;
}

export interface ScanJobResult {
  jobId: string;
  status: "completed" | "failed";
  url: string;
  completedAt: string;
  result?: unknown;
  error?: string;
}
