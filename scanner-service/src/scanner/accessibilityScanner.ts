
import AxePuppeteer from "@axe-core/puppeteer";
import type { Page } from "puppeteer";
import type { ScanResult } from "../types/scan.js";

export async function scanAccessibility(
  page: Page
): Promise<ScanResult> {
  const results = await new AxePuppeteer(page)
    .withTags([
      "wcag2a",
      "wcag2aa",
      "wcag21a",
      "wcag21aa",
      "wcag22aa",
    ])
    .analyze();

  return {
    url: page.url(),
    timestamp: new Date().toISOString(),

    summary: {
      violations: results.violations.length,
      passes: results.passes.length,
      incomplete: results.incomplete.length,
      inapplicable: results.inapplicable.length,
    },

    violations: results.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      description: violation.description,
      help: violation.help,
      helpUrl: violation.helpUrl,

      wcagTags: violation.tags.filter((tag) =>
        tag.startsWith("wcag")
      ),

      affectedElements: violation.nodes.map((node) => ({
        html: node.html,
        target: node.target,
        failureSummary: node.failureSummary ?? null,
      })),
    })),
  };
}
