#  Load Test Service (NestJS + Vue 3 + PostgreSQL + Docker)

Тестовое задание: сервис для нагрузки API `/items`, выполнено согласно требованиям.

##  Стек

| Компонент | Технология |
|-----------|------------|
| Backend   | NestJS (TypeScript), TypeORM |
| Frontend  | Vue 3 + Vite + TypeScript |
| Database  | PostgreSQL |
| Deploy    | Docker, docker-compose |

---

##  Запуск проекта

Требуется установленный Docker Desktop **или** Docker Toolbox (если Windows 10 Home до 22H2).

Клонируем репозиторий:

```bash
git clone <URL_РЕПОЗИТОРИЯ>
cd <ПАПКА_ПРОЕКТА>
Сборка и запуск:

bash
Копировать код
docker-compose build
docker-compose up
Ожидаемые сервисы:

Сервис	URL при Docker Desktop	URL при Docker Toolbox
Frontend	http://localhost:8080	http://<docker-ip>:8080
API	http://localhost:3000/items	http://<docker-ip>:3000/items

Узнать IP Docker Toolbox:

bash
Копировать код
docker-machine ip