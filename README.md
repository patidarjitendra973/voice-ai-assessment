# Conversation Session Service

A backend service built with **NestJS** and **MongoDB** to manage conversation sessions and events for a Voice AI platform.

Each incoming call creates a conversation session, events are recorded over time, and sessions can be completed in an idempotent and concurrency-safe manner.

---

## Tech Stack

- **Node.js**
- **NestJS**
- **TypeScript**
- **MongoDB (Mongoose)**
- **Swagger (OpenAPI)**

---

## Features

- Idempotent session creation
- Concurrent-safe event ingestion
- Immutable conversation events
- Paginated event retrieval
- Idempotent session completion
- MongoDB indexing for performance and data integrity
- Swagger API documentation

---

## Setup Instructions

### 1. Prerequisites

Make sure you have the following installed:

- Node.js `>= 18`
- MongoDB `>= 6`
- npm or yarn

---

### 2. Clone the Repository

```bash
git clone <repository-url>
cd conversation-session-service
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Environment Configuration

Create a .env file in the root directory:

```bash
PORT=3000
MONGO_URI=mongodb://localhost:27017/conversation-db
```

Ensure MongoDB is running locally or update the URI to point to a remote instance.


## How to Run the Project

### Development Mode
```bash
npm run start:dev
```

The server will start at:
```bash
http://localhost:3000
```
