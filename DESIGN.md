## 1. How did you ensure idempotency?
It use unique index on sessionId and for event on sessionId and eventId compound, also return the same/existing info in case of multilpe hit for the same input.

## 2. How does your design behave under concurrent requests?
Concurrent session creation is safe, concurrent event inserts is safe. Here database guarantees consistency.

## 3. What MongoDB indexes did you choose and why?
### ConversationSession
- `sessionId` unique
  - Fast lookup
  - Enforces idempotency

### ConversationEvent
- `sessionId, eventId` unique
  - Prevents duplicate events
  - Ensures idempotency

## 4. How would you scale this system for millions of sessions per day?
- **Horizontal scaling**
  - Stateless NestJS services behind a load balancer
- **MongoDB scaling**
  - Shard by `sessionId`
  - Use replica sets for read scalability
- **Write optimization**
  - Batch event inserts if needed
  - Use async queues (Kafka/SQS) for non-critical writes

## 5. What did you intentionally keep out of scope, and why?
- Data retention
  - Depends on business and compliance needs
- Analytics and reporting pipelines
  - Would introduce unnecessary complexity for MVP