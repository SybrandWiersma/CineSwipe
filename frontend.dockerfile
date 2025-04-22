FROM node:23-slim

WORKDIR /app
COPY ./cineswipe-frontend/package.json .
COPY ./cineswipe-frontend/package-lock.json .
RUN npm ci
COPY  ./cineswipe-frontend/ .

EXPOSE 5173
CMD ["npm", "run", "dev", "--host"]