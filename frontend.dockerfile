FROM node:23-slim

WORKDIR /app
COPY ./cineswipe-frontend/package.json .
RUN npm install
COPY  ./cineswipe-frontend/ .

EXPOSE 5173
CMD ["npm", "run", "dev", "--host"]