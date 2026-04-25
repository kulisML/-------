FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
COPY backend/package*.json ./backend/
RUN npm install
COPY backend ./backend
WORKDIR /app/backend
RUN npm run prisma:generate
RUN npm run build
USER node
CMD ["npm", "run", "start"]
