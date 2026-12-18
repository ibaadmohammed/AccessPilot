
export type ViolationImpact =
  | "minor"
  | "moderate"
  | "serious"
  | "critical"
  | null
  | undefined;

export interface AffectedElement {
  html: string;
  target: unknown;
  failureSummary: string | null;
}

export interface AccessibilityViolation {
  id: string;
  impact: ViolationImpact;
  description: string;
  help: string;
  helpUrl: string;
  wcagTags: string[];
  affectedElements: AffectedElement[];
}

export interface ScanSummary {
  violations: number;
  passes: number;
  incomplete: number;
  inapplicable: number;
}

export interface ScanResult {
  url: string;
  timestamp: string;
  summary: ScanSummary;
  violations: AccessibilityViolation[];
}
