# AI Customer Support Pipeline 🤖

**AI Customer Support Pipeline** is an event-driven support automation system that processes customer queries through Kafka-based microservices, semantic retrieval, and LLM response generation.

The project demonstrates how AI support systems can be designed as distributed backend pipelines instead of a single monolithic chatbot endpoint.

---

## 📌 Project Snapshot

| Area | Details |
| --- | --- |
| Type | Event-driven AI support system |
| Focus | Kafka, microservices, RAG, support automation |
| Backend | Node.js |
| Messaging | Apache Kafka |
| Storage | PostgreSQL + pgvector |
| AI | OpenAI API, semantic retrieval |
| Infrastructure | Docker, Docker Compose |
| GitHub | https://github.com/mayhemking007/AI-customer-support--pipeline |

---

## 🧩 Architecture

```text
                         +----------------------+
                         |   Customer / UI      |
                         |  submits support Q   |
                         +----------+-----------+
                                    |
                                    v
                         +----------------------+
                         | API Gateway Service  |
                         | validate + publish   |
                         +----------+-----------+
                                    |
                                    v
                         Kafka topic: user_queries
                                    |
                                    v
        +------------------------------------------------+
        |        Intent Classification Service           |
        |  classify query type, priority, and category   |
        +-----------------------+------------------------+
                                |
                                v
                    Kafka topic: classified_queries
                                |
                                v
        +------------------------------------------------+
        |          Retrieval Service                     |
        |  embed query + search knowledge base           |
        +-----------------------+------------------------+
                                |
                                v
                   PostgreSQL + pgvector knowledge base
                                |
                                v
                    Kafka topic: retrieved_context
                                |
                                v
        +------------------------------------------------+
        |        Response Generation Service             |
        |  build prompt + generate grounded response     |
        +-----------------------+------------------------+
                                |
                                v
                   Kafka topic: generated_responses
                                |
                                v
                         +----------------------+
                         |  Response Consumer   |
                         |  return/store answer |
                         +----------------------+
```

---

## ⚙️ Key Features

- Kafka-based event pipeline for asynchronous processing
- Separate services for query intake, classification, retrieval, and response generation
- pgvector semantic search over internal knowledge base content
- LLM-generated support responses grounded in retrieved context
- Docker Compose setup for running Kafka, PostgreSQL, and services together

---

## 🔄 Application Flow

1. A customer submits a support query.
2. The API service publishes the query to Kafka.
3. The classification service identifies the query category and intent.
4. The retrieval service searches relevant knowledge base content using pgvector.
5. The response service generates an answer using retrieved context.
6. The final response is published and returned or stored by the consumer.

---

## ✅ Summary

AI Customer Support Pipeline demonstrates event-driven backend design for LLM applications, including Kafka messaging, microservice boundaries, semantic retrieval, Dockerized infrastructure, and retrieval-grounded response generation.
