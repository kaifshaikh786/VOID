export type PairingPackage = {
  deviceId: string;
  displayName: string;
  publicKey: string;
};

export const PAIRING_URI_PREFIX = "airmesh://identity/";

function safePart(value: string, label: string): string {
  const normalized = value.trim();
  if (!normalized || normalized.includes("|")) {
    throw new Error(`${label} is missing or contains an unsupported separator.`);
  }
  return normalized;
}

export function createPairingPackage(input: PairingPackage): string {
  const deviceId = safePart(input.deviceId, "Device ID");
  const displayName = safePart(input.displayName, "Display name");
  const publicKey = safePart(input.publicKey, "Public key");
  return `${PAIRING_URI_PREFIX}${deviceId}|${displayName}|${publicKey}`;
}

/** Accepts either the complete Air Mesh QR value or the portable body copied from it. */
export function parsePairingPackage(rawValue: string): PairingPackage {
  const trimmed = rawValue.trim();
  const body = trimmed.startsWith(PAIRING_URI_PREFIX)
    ? trimmed.slice(PAIRING_URI_PREFIX.length)
    : trimmed;
  const [deviceId, displayName, publicKey, ...extra] = body.split("|").map((part) => part.trim());
  if (extra.length > 0 || !deviceId || !displayName || !publicKey) {
    throw new Error("Use an Air Mesh QR or a device ID|display name|public key pairing package.");
  }
  return {
    deviceId: safePart(deviceId, "Device ID"),
    displayName: safePart(displayName, "Display name"),
    publicKey: safePart(publicKey, "Public key"),
  };
}
