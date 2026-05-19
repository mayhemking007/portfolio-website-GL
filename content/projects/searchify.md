# Searchify - AI Search Engine with Hybrid Retrieval and RAG 🔎

**Searchify** is a full-stack AI search engine that combines keyword search, semantic search, and RAG to generate grounded answers with source context.

The project focuses on building the kind of backend pipeline used in modern AI search products: crawl content, index it, retrieve relevant chunks, generate an answer, and surface where the answer came from.

---

## 📌 Project Snapshot

| Area | Details |
| --- | --- |
| Type | Full-stack AI search application |
| Focus | Hybrid search, RAG, crawling, indexing, observability |
| Frontend | React, Vite, Tailwind CSS |
| Backend | Node.js, TypeScript, Express.js |
| Infrastructure | Elasticsearch, Redis, BullMQ, PostgreSQL, Prometheus, Grafana |
| Repository | https://github.com/mayhemking007/searchify |

---

## Website View

Searchify uses a clean search-first interface with an AI answer layer, source context, and critical insight output.

![Searchify search interface](/photos/searchify-1.png)

![Searchify answer view](/photos/searchify-2.png)

---

## 🔍 What It Does

Searchify lets users ask a question and receive an AI-generated answer backed by retrieved source material.

Core flow:

```text
Seed URLs
  -> Crawler
  -> Cleaner + Chunker
  -> Background Indexing Workers
  -> Elasticsearch + PostgreSQL + Redis
  -> Hybrid Search
  -> RAG Answer
  -> Sources + Critical Insight
  -> React Frontend
```

---

## ⚙️ Key Features

### Hybrid Search

Combines keyword-based retrieval with semantic vector search so queries can match both exact terms and meaning.

### RAG Answers with Sources

Retrieves relevant chunks before generation, helping the AI answer stay grounded in indexed content instead of acting like a generic chatbot.

### Critical Insight Layer

Adds a short critique of the generated answer by highlighting possible assumptions, missing context, or limitations.

### Crawling and Indexing Pipeline

Uses a custom crawler, content cleaning, chunking, and asynchronous workers to prepare searchable content.

### Observability

Includes Prometheus and Grafana metrics for tracking API latency, search latency, RAG latency, and request volume.

---

## 🧠 What This Project Demonstrates

- Designing a backend-heavy AI application
- Building search and retrieval pipelines
- Using queues and caching for background processing
- Integrating RAG into a practical product flow
- Thinking about answer quality, source grounding, and system observability

---

## ✅ Summary

Searchify is more than a chatbot wrapper. It demonstrates a complete AI search pipeline with crawling, chunking, indexing, hybrid retrieval, answer generation, source attribution, and monitoring.

The project shows my ability to connect AI features with real backend system design.
