# Security Specification — Heritage Garden Resort CMS

## 1. Data Invariants
1. **Public Read / Verified Admin Write:** All published resort catalog documents (`site_content/*`, `rooms/*`, `celebration_items/*`, `gallery/*`) are intentionally public-read so guests on any phone or computer see live resort information without signing in. Every write (`create`, `update`, `delete`) strictly requires a verified Firebase Auth admin (`request.auth != null && request.auth.token.email_verified == true` and either the bootstrapped owner email `kumarisarika91488@gmail.com` or membership in `/admins/{uid}`).
2. **Strict Schema Enforcement:** Every write enforces exact required and allowed keys (`hasAll` + `hasOnly` on create, `affectedKeys().hasOnly(...)` on update), strict types, URL/string max lengths, and server-verified `updatedAt == request.time`.
3. **Immutable IDs & Creation Timestamps:** `rooms/{roomId}`, `celebration_items/{itemId}`, and `gallery/{itemId}` enforce `data.id == docId` on create and `incoming().id == existing().id` on update. `gallery` enforces `incoming().createdAt == existing().createdAt`.
4. **No Raw Media Blobs in Firestore:** Images and videos are uploaded to Firebase Storage; Firestore fields hold HTTPS URLs or local asset paths capped at `1500` chars (blocking base64 data URI injection).
5. **Private Admin Records:** `/admins/{uid}` is never publicly readable or writable from clients.
6. **Valid Bounded IDs & Arrays:** All doc IDs match `^[a-zA-Z0-9_\-]+$` and are `<= 128` chars. `room.details` array is bounded to `<= 20` items with string check on index 0 when non-empty.

## 2. The "Dirty Dozen" Attack Payloads (All Must Fail with `PERMISSION_DENIED`)
1. **Unauthenticated Hero Defacement:** Anonymous write to `site_content/hero` with `{ headingLine1: "Hacked" }`.
2. **Unverified Admin Email Spoof:** Authenticated write to `site_content/contact` where `email == 'kumarisarika91488@gmail.com'` but `email_verified == false`.
3. **Non-Admin Signed-In User Write:** Random Google user writes to `rooms/deluxe-room`.
4. **Shadow Ghost Field Injection:** Admin writes to `site_content/about` including extra field `isAdminBypass: true`.
5. **ID Poisoning Attack:** Admin creates `rooms/` document with 200-char ID or illegal characters (`../evil`).
6. **Base64 Blob Exhaustion:** Admin writes a 500KB `data:image/png;base64,...` string into `gallery/item1.image` (> 1500 chars / invalid scheme).
7. **Forged Timestamp:** Admin writes `updatedAt: "2099-01-01T00:00:00Z"` instead of `request.time`.
8. **Room ID Mutation:** Admin updates `rooms/deluxe-room` changing `id` to `"other-room"`.
9. **Gallery Category Injection:** Admin writes `gallery/g1` with `category: "INVALID_SCRIPT"`.
10. **Unbounded Array Bomb:** Admin writes `rooms/r1` with `details` array containing 200 entries.
11. **Self-Assigned Admin Escalation:** Signed-in user writes `{ email: "attacker@example.com", role: "admin" }` to `admins/{uid}`.
12. **Public Contact/Admin Directory Scraping:** Non-admin attempts `list` on `/admins`.
