# KOD+ 2027 Infra Arena

React + Three.js платформа для хакатона КОД+ 2027. В проекте есть анимированный лендинг, карта площадки, командообразование, регистрация, список участников, турнирная таблица, личный кабинет, чат-помощник, админка, API, PostgreSQL и Docker/Nginx.

## Что внутри

- `frontend/` - React-приложение с Three.js и UI
- `backend/` - Express API, Prisma и бизнес-логика
- `docker-compose.yml` - локальный стенд из фронта, бэка, БД и Nginx
- `nginx/` - reverse proxy конфиг
- `docs/` - спецификация и план реализации

## Главные экраны

- `/` - лендинг
- `/#register` - регистрация участника
- `/#venue` - 3D-карта площадки
- `/#teams` - командообразование
- `/#participants` - список участников
- `/#tournament` - турнирная таблица
- `/#profile` - личный кабинет
- `/#admin` - админ-панель

## Быстрый запуск

### Локально

1. Установи зависимости:

```bash
npm install
```

2. Запусти backend:

```bash
npm run dev --workspace backend
```

3. В другом окне запусти frontend:

```bash
npm run dev --workspace frontend
```

4. Открой:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000`

### Через Docker

1. Собери и подними весь стенд:

```bash
npm run docker:up
```

2. Открой сайт:

```bash
http://localhost:8080
```

3. Останови стенд:

```bash
npm run docker:down
```

## Админ-доступ для демо

- Логин: `admin`
- Пароль: `kodplus2027`

Эти значения лежат в `docker-compose.yml` и могут быть переопределены через `ADMIN_LOGIN` и `ADMIN_PASSWORD`.

## Структура проекта

### Frontend

- `frontend/src/main.tsx` - вход React
- `frontend/src/App.tsx` - hash-routing
- `frontend/src/pages/` - все экраны
- `frontend/src/components/` - Three.js сцены и чат
- `frontend/src/lib/` - API-клиент и утилиты
- `frontend/src/styles.css` - общие стили и адаптив

### Backend

- `backend/src/server.ts` - запуск Express
- `backend/src/routes/` - API-роуты
- `backend/src/services/` - бизнес-логика
- `backend/src/validation.ts` - Zod-схемы
- `backend/prisma/schema.prisma` - схема БД

## База данных

Используется PostgreSQL. Данные участников и команд сохраняются в volume `postgres-data`, поэтому после перезапуска Docker они не теряются.

## Проверка Docker

Если нужно быстро проверить, что всё собралось:

```bash
docker compose config
docker compose build
```

Если сборка проходит, значит конфиги синтаксически и по зависимостям согласованы.

## VM и сеть

### Вариант 1. Локально на хосте

Открывай:

```text
http://localhost:8080
```

### Вариант 2. Доступ с другого устройства в одной сети

Открой IP хоста:

```text
http://<HOST_IP>:8080
```

### Вариант 3. Hostname через hosts-файл

Добавь на клиентской машине:

```text
<HOST_IP> kodplus.local
```

Потом открой:

```text
http://kodplus.local:8080
```

### Вариант 4. VirtualBox

- Bridged Adapter - виртуалка получает адрес в локальной сети, сайт открывается по `http://<VM_IP>:8080`
- NAT + Port Forwarding - пробрось порт `8080` хоста на `8080` гостя

## Что должно работать

- отправка регистрации без перезагрузки страницы
- список участников из backend
- админка с логином и статусами
- карта площадки и командообразование
- маршрут к зоне на карте
- копирование invite-кода команды
- личный кабинет
- чат-помощник

## Если что-то не поднимается

1. Проверь, что запущен Docker Desktop
2. Проверь, что занятые порты `4000`, `5173`, `8080`, `5432` свободны
3. Запусти:

```bash
docker compose down
docker compose up --build
```

4. Если backend не видит БД, проверь `DATABASE_URL` в `docker-compose.yml`

