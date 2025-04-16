FROM node:23-slim

RUN apt-get update && \ 
    apt-get install -y mariadb-server

WORKDIR /app
COPY ./cineswipe-backend/ ./

RUN npm install

EXPOSE 3000

CMD ["npm", "run", "dev"]