# Air Mesh Two-Phone Retest Checklist

This checklist applies to **Air Mesh 1.5.4**. It verifies the repaired authority return, durable device identity, QR pairing, nearby-peer identity link, and offline message flow. It does not claim that every Android model supports BLE peripheral advertising or Wi-Fi Direct in the same way.

| Step | Phone A | Phone B | Expected result |
|---|---|---|---|
| 1 | Install the new 1.5.4 APK and open Air Mesh. | Install the same new APK and open Air Mesh. | Each phone displays its own `airmesh-…` device ID in Settings → Profile. Neither device should show the shared `local-device` prototype ID. |
| 2 | Open Settings → Profile. | Open Contacts → Add contact → Scan trusted QR. | The scanner requests camera permission only when selected and saves Phone A as a local trusted contact after a valid scan. |
| 3 | Repeat Step 2 in the opposite direction. | Show its Profile pairing QR. | Both devices have a trusted contact and a direct local conversation. QR pairing alone must not claim a Bluetooth connection. |
| 4 | Open Nearby devices, grant Nearby permissions, select Phone B’s trusted identity, and start a scan. | Grant Nearby permissions and start a scan/advertising flow. | Discovery may use Wi-Fi Direct where available and BLE/GATT otherwise. A model that cannot advertise BLE must show its native limitation rather than a false connection. |
| 5 | Connect the discovered phone. | Keep Air Mesh foregrounded while accepting the native connection state. | The connected native peer is explicitly linked to the selected trusted QR identity. The screen confirms this mapping before direct encrypted chat is attempted. |
| 6 | Send a short message in the direct chat. | Open the matching direct chat. | The sender initially sees **Accepted by peer** only after a local hop accepts the envelope. The recipient receives and persists the decrypted message when the native transport callback arrives. |
| 7 | Open Authority Console and sign in with the deployment owner or an administrator account. | — | The OAuth callback returns directly to Air Mesh Ops. A non-owner, non-admin account must show **Access not granted** rather than receiving publishing access. |

> **Hardware boundary:** successful automated tests validate protocol, identity, QR parsing, peer-ID mapping, and UI routing. Actual Android discovery, GATT subscription, Wi-Fi Direct group negotiation, and camera permission must still be checked with two compatible physical phones running this new APK.

If Step 4 or 5 fails, export Settings → About Air Mesh → diagnostics from both phones. Keep the exported redacted files with the phone models, Android versions, whether Bluetooth/Wi-Fi Direct were enabled, and the exact on-screen error before filing an issue.
