export function createAirMeshDeviceId(randomValue?: string): string {
  const generated = randomValue
    ?? globalThis.crypto?.randomUUID?.()
    ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  const compact = generated.replace(/[^a-zA-Z0-9]/g, "").slice(0, 20).toLowerCase();
  return `airmesh-${compact || "local"}`;
}
