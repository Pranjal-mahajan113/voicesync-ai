# Step 1: React app ka build banao
FROM node:22-alpine AS client-build
WORKDIR /client
COPY client/package*.json ./
RUN npm install
COPY client/ ./
RUN npm run build

# Step 2: Express server, jisme React ka build bhi rakha jata hai
FROM node:22-alpine
WORKDIR /app
COPY server/package*.json ./
RUN npm install --omit=dev
COPY server/ ./
COPY --from=client-build /client/dist ./public

ENV PORT=3000
EXPOSE 3000
CMD ["node", "server.js"]