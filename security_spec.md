# Nexora Labs Backend Security Spec

## 1. Data Invariants
1. **PII Isolation**: Public slot availability lives exclusively in `/bookedSlots/{slotId}` with zero personal information (`dateIso`, `timeSlot`, `status`, `createdAt`). Client PII (`name`, `email`, `phone`, `description`, `notes`) lives strictly inside `/enquiries/{enquiryId}`, which is readable, listable, updatable, and deletable **only** by a verified admin (`harshakondapalli07@gmail.com` with `email_verified == true` or UID present in `/admins/{uid}`).
2. **No Double-Booking**: Every slot lock uses a deterministic ID (`YYYY-MM-DD_HHMM`, matching `dateIso` and `timeSlot`). Public callers may only `create` a slot lock if it does not already exist; `update` and `delete` are admin-only.
3. **Atomic Enquiry + Slot Sync**: When an enquiry specifies a non-empty `callSlotId`, `enquiries` creation verifies via `existsAfter()` that the corresponding `/bookedSlots/{callSlotId}` document is written in the same atomic batch.
4. **Immutable Client Submission Fields**: Once submitted, an enquiry's client fields and `createdAt` timestamp cannot be mutated. Admin updates are strictly restricted to `['status', 'notes', 'updatedAt']`.
5. **Server Timestamps**: All `createdAt` and `updatedAt` fields must equal `request.time`.
6. **Strict Keys & Bounds**: Every document enforces `keys().hasAll(...) && keys().hasOnly(...)`, exact enum checks, email format regex, and `.size()` limits on every string.
7. **Default Deny**: Any unmatched path is denied read and write.

## 2. Adversarial "Dirty Dozen" Payloads
1. **Ghost Field on Enquiry Create**: Includes extra key `isAdmin: true` -> DENIED (`hasOnly` check).
2. **Ghost Field on Slot Lock Create**: Includes `email: "attacker@example.com"` inside `/bookedSlots` -> DENIED (PII isolation + `hasOnly`).
3. **Email Spoofing Admin Read**: Signed in with `harshakondapalli07@gmail.com` but `email_verified: false` -> DENIED (`email_verified == true` gate).
4. **Non-Admin List Enquiries**: Signed in as arbitrary verified user attempting `list` on `/enquiries` -> DENIED (`isAdmin()` gate).
5. **Unauthenticated Read Enquiry**: Anonymous `get` on `/enquiries/abc123` -> DENIED.
6. **Forged Enquiry Status on Create**: Client submits `status: "scheduled"` instead of `"new"` -> DENIED.
7. **Forged Notes on Create**: Client submits non-empty `notes: "Approved 100%"` -> DENIED.
8. **Orphaned Slot Reference**: Client creates enquiry with `callSlotId: "2026-12-22_1030"` without writing `/bookedSlots/2026-12-22_1030` in the same batch -> DENIED (`existsAfter()` check).
9. **Slot ID Poisoning**: Client writes `/bookedSlots/` with a 500-char ID or mismatched `dateIso`/`timeSlot` -> DENIED (`isValidId` + exact ID match).
10. **Client Timestamp Forgery**: Client creates enquiry with `createdAt` set to a past date instead of `request.time` -> DENIED.
11. **Admin Value Poisoning / Immutable Mutation**: Admin update attempts to change `email` or inject a 5,000-char `notes` string -> DENIED (`affectedKeys().hasOnly` + `isValidEnquiryUpdate`).
12. **Self-Assigned Admin Record**: Attacker tries `setDoc('/admins/' + uid, { email, role: 'admin' })` -> DENIED (`allow write: if false`).
