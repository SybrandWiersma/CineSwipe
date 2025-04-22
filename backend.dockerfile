FROM node:23-slim

RUN apt-get update && \ 
    apt-get install -y mariadb-server

WORKDIR /app
COPY ./cineswipe-backend/package.json .
COPY ./cineswipe-backend/package-lock.json .
RUN npm ci
COPY  ./cineswipe-backend/ .

EXPOSE 3000
CMD ["npm", "run", "dev"]