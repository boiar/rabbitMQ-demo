# RabbitMQ Demo Project

![Project Preview](project.png)

This project demonstrates how to use **RabbitMQ** with a simple **Producer** and **Consumer** setup using **Node.js** and **Docker**.
It runs RabbitMQ in containers and provides example code for producing and consuming messages efficiently.

---

## Features

- Runs **RabbitMQ** using Docker Compose.

- RabbitMQ **Producer**: sends messages to a topic.

- RabbitMQ **Consumer**: reads messages from a topic.

- Minimal configuration for quick testing and learning.

---

## Technologies Used

- **NodeJs**
- **RabbitMQ**
- **Docker & Docker Compose**

---

## Setup & Run


**1. Clone the repository:**

```
git clone https://github.com/boiar/rabbitMQ-demo.git

cd rabbitMQ-demo
```

**2. Start RabbitMQ:**

```
docker-compose up -d
```

**3. Verify containers are running:**

```
docker ps
```

## Resources
You can find all related notes, references, and RabbitMQ learning materials here:
https://www.notion.so/RabbitMQ-2844d43c353b80e2bd7fd8900daacab9?source=copy_link