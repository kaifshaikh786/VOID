import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { createAirMeshDeviceId } from "../mobile/src/services/local-device-identity";
import { MeshService, MockLoopbackTransport } from "../mobile/src/services/mesh-service";
import { createPairingPackage, parsePairingPackage } from "../mobile/src/services/pairing-package";

describe("connectivity repair contracts", () => {
  it("creates and parses a complete portable QR pairing package", () => {
    const encoded = createPairingPackage({
      deviceId: "airmesh-river-7",
      displayName: "River Team",
      publicKey: "public-key-material",
    });

    expect(parsePairingPackage(encoded)).toEqual({
      deviceId: "airmesh-river-7",
      displayName: "River Team",
      publicKey: "public-key-material",
    });
    expect(() => parsePairingPackage("airmesh://identity/only-device")).toThrow(/pairing package/i);
  });

  it("uses a durable Air Mesh-prefixed local device identity instead of the shared prototype fallback", () => {
    expect(createAirMeshDeviceId("a1b2-c3d4")).toBe("airmesh-a1b2c3d4");
  });

  it("delivers an incoming frame only after the mesh service is configured with the real recipient identity", async () => {
    const mesh = new MeshService(new MockLoopbackTransport(), "local-device");
    const received: string[] = [];
    mesh.onMessageReceived((message) => received.push(message.message_id));
    await mesh.connect("transport-peer");

    await mesh.sendEncryptedMessage("transport-peer", {
      message_id: "before-real-identity",
      sender_id: "airmesh-peer-a",
      receiver_id: "airmesh-device-b",
      content_type: "text",
      content: "encrypted-envelope",
      timestamp: new Date().toISOString(),
      ttl: 4,
    });
    await Promise.resolve();
    expect(received).toEqual([]);

    mesh.setSelfId("airmesh-device-b");
    await mesh.sendEncryptedMessage("transport-peer", {
      message_id: "after-real-identity",
      sender_id: "airmesh-peer-a",
      receiver_id: "airmesh-device-b",
      content_type: "text",
      content: "encrypted-envelope",
      timestamp: new Date().toISOString(),
      ttl: 4,
    });
    await Promise.resolve();
    expect(received).toEqual(["after-real-identity"]);
  });

  it("keeps QR identity, Authority login return, scanner, incoming-chat wiring, and Wi-Fi Direct ID normalization present in source", () => {
    const app = readFileSync("app/(tabs)/index.tsx", "utf8");
    const authority = readFileSync("components/authority-console.tsx", "utf8");
    const callback = readFileSync("app/oauth/callback.tsx", "utf8");
    const wifi = readFileSync("mobile/src/services/wifi-direct-client.native.ts", "utf8");

    expect(app).toContain("CameraView");
    expect(app).toContain("parsePairingPackage");
    expect(app).toContain("meshService.bindPeerTransportId");
    expect(app).toContain("meshService.onMessageReceived");
    expect(authority).toContain('startOAuthLogin("authority")');
    expect(callback).toContain('destination === "authority" ? "/(tabs)?open=authority"');
    expect(wifi).toContain("device.deviceId");
  });
});
