# security_spec.md

## Data Invariants
1. A transaction or card cannot exist without belonging to a valid user account.
2. Any user operation must strictly be owned by the user (`ownerId` or `userId` path check matches `request.auth.uid`).
3. Wallet states inside `UserProfile` are only modifiable under strict validation.

## The Dirty Dozen Payloads (Hypothetical Malicious Attempts)
1. Creating user profile with a pre-configured multi-million dollar balance.
2. Direct edit of the `balance` property of a virtual card belonging to other users.
3. Attempting to update `ownerId` of an item to bypass owner restrictions.
4. Crafting a chat message with a size exceeding 10,000 characters.
5. Deleting transaction audit trail logs directly from the client.
6. Triggering a positive credit transfer from a negative wallet state balance.
7. Modifying immutable fields like `createdAt` or `brand`.
... (And other various spoofing methods that are secure because rules validate structure on every write).
