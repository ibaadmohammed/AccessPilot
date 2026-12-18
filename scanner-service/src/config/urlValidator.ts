
import ipaddr from "ipaddr.js";
import { lookup } from "node:dns/promises";

export interface ValidatedUrl {
  url: URL;
  hostname: string;
  resolvedAddresses: string[];
}

const BLOCKED_HOSTNAMES = new Set([
  "localhost",
  "localhost.localdomain",
  "metadata.google.internal",
  "metadata",
]);


function isPublicIp(address: string): boolean {
  try {
    const parsed = ipaddr.parse(address);

    if (parsed instanceof ipaddr.IPv6) {
      if (parsed.isIPv4MappedAddress()) {
        return parsed.toIPv4Address().range() === "unicast";
      }
    }

    return parsed.range() === "unicast";
  } catch {
    return false;
  }
}


function validateHostname(hostname: string): void {
  const normalized = hostname.toLowerCase().replace(/\.$/, "");

  if (
    !normalized ||
    BLOCKED_HOSTNAMES.has(normalized) ||
    normalized.endsWith(".localhost") ||
    normalized.endsWith(".local") ||
    normalized.endsWith(".internal")
  ) {
    throw new Error("Local or internal hostnames are not allowed.");
  }
}

export async function validateUrl(input: string): Promise<ValidatedUrl> {
  let url: URL;

  try {
    url = new URL(input.trim());
  } catch {
    throw new Error("Please provide a valid website URL.");
  }

  if (!["http:", "https:"].includes(url.protocol)) {
    throw new Error("Only HTTP and HTTPS URLs are allowed.");
  }

  if (url.username || url.password) {
    throw new Error("URLs containing credentials are not allowed.");
  }

  if (url.port && !["80", "443"].includes(url.port)) {
    throw new Error("Only standard HTTP and HTTPS ports are allowed.");
  }

  const hostname = url.hostname
    .replace(/^\[/, "")
    .replace(/\]$/, "")
    .toLowerCase();

  validateHostname(hostname);

  let addresses: string[];

  if (ipaddr.isValid(hostname)) {
    addresses = [hostname];
  } else {
    try {
      const records = await lookup(hostname, {
        all: true,
        verbatim: true,
      });

      addresses = records.map((record) => record.address);
    } catch {
      throw new Error("Unable to resolve the website hostname.");
    }
  }

  if (addresses.length === 0) {
    throw new Error("The hostname has no resolved IP addresses.");
  }

  if (addresses.some((address) => !isPublicIp(address))) {
    throw new Error("The website resolves to a restricted IP address.");
  }

  return {
    url,
    hostname,
    resolvedAddresses: addresses,
  };
}
