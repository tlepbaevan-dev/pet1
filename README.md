# 🧪 Async HTTP Handler (Node.js + RabbitMQ)

Проект демонстрирует асинхронную обработку HTTP-запросов с использованием микросервисной архитектуры и RabbitMQ.

---

## 📦 Стек технологий

- Node.js
- Express.js
- TypeScript
- RabbitMQ
- Docker / Docker Compose
- ts-node-dev
- Winston (логирование)

---

## ⚙️ Архитектура

Архитектура проекта состоит из двух микросервисов:

- `m1-service`: принимает HTTP-запрос, формирует задачу и отправляет её в очередь RabbitMQ.
- `m2-service`: получает задачи из очереди и обрабатывает их асинхронно.

Между ними используется очередь сообщений RabbitMQ, обеспечивающая отказоустойчивость и масштабируемость.

---

## 🚀 Запуск проекта

> Убедитесь, что на компьютере установлен **Docker** и **Docker Compose**.

1. Склонируйте репозиторий:

```bash
git clone https://github.com/ваш-профиль/async-http-handler.git
cd async-http-handler


```
# async-http-handler
