# KOD+ 2027 Infra Arena

React + Three.js хакатон-платформа с вау-лендингом, регистрацией участников, командами, турнирной таблицей, админ-панелью, PostgreSQL, Docker Compose и Nginx.

## Local Development

```bash
npm install
npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:4000  
Admin: http://localhost:5173/#admin

Admin demo credentials:

```text
login: admin
password: kodplus2027
```

## Docker Demo

```bash
npm run docker:up
```

Site: http://localhost:8080

## Demo Routes

- `/` landing
- `/#register` registration
- `/#participants` participants
- `/#tournament` tournament table
- `/#admin` organizer dashboard

## Requirements Covered

- Лендинг KOD+ 2027
- Адаптивный дизайн
- React + Three.js animated hero
- Регистрация без перезагрузки через Fetch API
- PostgreSQL storage
- Участники и команды
- Турнирная таблица
- Админ-панель
- Admin login/password через environment variables
- Docker Compose startup
- Nginx reverse proxy
- Nginx directory listing disabled and server tokens hidden
- LAN access by IP
- Hostname access through hosts file
- VirtualBox deployment notes

## Network Checks

Windows host:

```text
http://localhost:8080
```

Other device on the same LAN:

```text
http://<HOST_IP>:8080
```

Hostname bonus:

```text
<HOST_IP> kodplus.local
```

Add this line to the client machine hosts file, then open:

```text
http://kodplus.local:8080
```

VirtualBox:

- Bridged Adapter: open `http://<VM_IP>:8080` from the host or another LAN device.
- NAT: add forwarded port Host `8080` to Guest `8080`.

Persistence check:

```bash
docker compose up -d --build
docker compose restart
```

After restart, registered participants remain visible because PostgreSQL uses the `postgres-data` volume.
