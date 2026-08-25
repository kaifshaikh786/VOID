import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

import { generateEphemeralKeyPair } from "./cryptoService";
import type { KeyPair } from "../types/security-data";

const PAIRING_KEY_STORAGE = "airmesh.pairing.identity.v1";

async function readStoredIdentity(): Promise<KeyPair | null> {
  const raw = Platform.OS === "web"
    ? await AsyncStorage.getItem(PAIRING_KEY_STORAGE)
    : await SecureStore.getItemAsync(PAIRING_KEY_STORAGE);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as KeyPair;
    return parsed.publicKey && parsed.privateKey && parsed.algorithm === "x25519" ? parsed : null;
  } catch {
    return null;
  }
}

async function writeStoredIdentity(identity: KeyPair): Promise<void> {
  const raw = JSON.stringify(identity);
  if (Platform.OS === "web") {
    await AsyncStorage.setItem(PAIRING_KEY_STORAGE, raw);
    return;
  }
  await SecureStore.setItemAsync(PAIRING_KEY_STORAGE, raw);
}

/** Keeps the X25519 key pair stable so a displayed pairing QR remains valid after app restarts. */
export async function getOrCreateLocalPairingIdentity(): Promise<KeyPair> {
  const existing = await readStoredIdentity();
  if (existing) return existing;
  const created = await generateEphemeralKeyPair();
  await writeStoredIdentity(created);
  return created;
}
