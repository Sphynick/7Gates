# Security Specification — 7GATES Firestore Rules

## 1. Data Invariants
1. **Listings (`/listings/{listingId}`)**: Publicly readable by anyone (`get`, `list`). Creation, updates, and deletion are restricted exclusively to verified admins (`isAdmin()`). Every field is strictly typed and bounded in length; `createdAt` is server-validated on create and immutable on update.
2. **Inquiries (`/inquiries/{inquiryId}`)**: Anyone may submit an inquiry (`create`) with `handled == false`, `createdAt == request.time`, and bounded strings. Because inquiries contain PII (`email`, `phone`, `name`), `get`, `list`, `update`, and `delete` are strictly restricted to `isAdmin()`.
3. **Reviews (`/reviews/{reviewId}`)**: Public `get` and `list` queries can only return documents where `resource.data.approved == true` (or any document if `isAdmin()`). Authenticated, email-verified users may `create` a review only with `uid == request.auth.uid`, `approved == false`, `rating in [1,2,3,4,5]`, and `createdAt == request.time`. Only `isAdmin()` may `update` (moderate `approved`, `name`, `rating`, `text` while preserving immutable `uid` and `createdAt`) or `delete`.
4. **Admins (`/admins/{adminId}`)**: Only bootstrapped verified admins may read or manage admin documents.

## 2. Dirty Dozen Adversarial Payloads
1. **Shadow Field Injection on Inquiry**: `{ name: "Eve", email: "eve@test.com", message: "Hi", handled: false, createdAt: request.time, isAdmin: true }` -> `PERMISSION_DENIED` (`hasOnly` rejects `isAdmin`).
2. **Pre-Handled Inquiry Spoof**: `{ name: "Eve", email: "eve@test.com", message: "Hi", handled: true, createdAt: request.time }` -> `PERMISSION_DENIED` (`handled == false` required).
3. **Client-Forged Inquiry Timestamp**: `{ name: "Eve", email: "eve@test.com", message: "Hi", handled: false, createdAt: "2020-01-01T00:00:00Z" }` -> `PERMISSION_DENIED` (`createdAt == request.time` required).
4. **Oversized Inquiry Message (DoW)**: `{ name: "Eve", email: "eve@test.com", message: "<2500 chars>", handled: false, createdAt: request.time }` -> `PERMISSION_DENIED` (`message.size() <= 2000`).
5. **Non-Admin PII Read on Inquiries**: Unauthenticated or standard user `get` / `list` on `/inquiries` -> `PERMISSION_DENIED`.
6. **Self-Approved Review Creation**: Authenticated user creates review with `approved: true` -> `PERMISSION_DENIED` (`approved == false` required).
7. **Review Identity Spoofing**: User A creates review with `uid: "user_B"` -> `PERMISSION_DENIED` (`uid == request.auth.uid`).
8. **Unverified Email Review Creation**: User with `email_verified == false` creates review -> `PERMISSION_DENIED`.
9. **Out-of-Range Rating**: User creates review with `rating: 99` or `rating: "5"` -> `PERMISSION_DENIED`.
10. **Unapproved Review Scraping (`list`)**: Non-admin runs `getDocs(collection(db, "reviews"))` without `where("approved", "==", true)` -> `PERMISSION_DENIED`.
11. **Admin Spoof with Unverified Email**: User claims `email: "sphynick@gmail.com"` with `email_verified: false` attempts listing write -> `PERMISSION_DENIED`.
12. **Poisoned Document ID**: Write to `/listings/<200-char-invalid-id!@#>` -> `PERMISSION_DENIED` (`isValidId` rejects).
