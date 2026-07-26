![MemoGrafter logo](/photos/memografter-logo.png)

# MemoGrafter

**Structured, graph-backed memory for TypeScript chatbots.**

MemoGrafter turns conversations and raw text into topic-aware memory, recalls relevant facts later, and selectively transfers memory between chatbots or sessions.

[Website](https://memografter.com) · [GitHub](https://github.com/mayhemking007/memo-grafter) · [npm](https://www.npmjs.com/package/memo-grafter) · [Playground](https://mgplayground-green.vercel.app)

---

## Why MemoGrafter?

Long conversations either overflow the context window or lose useful history when old messages are removed. MemoGrafter keeps memory outside the prompt and injects only relevant context when it is needed.

Its key idea is **memory grafting**: selected memories can be copied into another chatbot or session without merging the complete conversation history.

---

## How It Works

![MemoGrafter memory pipeline](/photos/memografter-flow.png)

New content is incrementally segmented into topics and atomic memories. PostgreSQL and pgvector store the nodes, embeddings, graph edges, lifecycle state, and graft provenance used for recall and transfer.

---

## What It Provides

- Topic drift detection and incremental ingestion
- Structured facts, insights, questions, tasks, and references
- Semantic recall with graph-aware context
- Selective grafting across chatbots and sessions
- Text ingestion for documents, transcripts, and editors
- OpenAI, Anthropic, Gemini, and custom adapters
- Optional BullMQ ingestion and Redis recall caching
- Local Studio for graph, table, and prompt inspection

---

## Quick Start

Set up MemoGrafter's project files and database infrastructure:

```bash
npx memo-grafter init
npx memo-grafter migrate
```

Create and initialize a memory-aware chatbot:

```ts
const agent = new MemoGrafterAgent({
  db: { connectionString: process.env.DATABASE_URL! },
  llm: new OpenAILLMAdapter("gpt-4o"),
  embedder: new OpenAIEmbedAdapter("text-embedding-3-small"),
});

await agent.initialize();

await agent.invoke("I am planning a trip to Japan.");
await agent.invoke("I prefer quiet towns, bookstores, and local cafes.");
```

---

## Architecture

| Layer | Responsibility |
| --- | --- |
| `MemoGrafterAgent` | Chat, recall, ingestion, grafting, and session lifecycle |
| Pipelines | Topic detection, memory extraction, retrieval, and prompt assembly |
| `GraphStore` | Persistence boundary for messages, nodes, edges, and provenance |
| `PostgresGraphStore` | PostgreSQL and pgvector implementation |
| CLI and Studio | Setup, migrations, and local memory inspection |

`MemoGrafterAgent` is a memory-aware chatbot wrapper—not an autonomous agent runtime. It manages what a chatbot can remember, recall, and transfer.

---

## Built With

`TypeScript` · `Node.js` · `PostgreSQL` · `pgvector` · `BullMQ` · `Redis`
