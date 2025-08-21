FROM node:current-alpine3.22

LABEL maintainer="Ece Duman"
LABEL version="1.0"
LABEL description="Dockerfile for MyProject2"
 
ENV NODE_ENV=production
ENV PORT=8080

ARG APP_DIR2=/usr/src/app2
WORKDIR $APP_DIR2
COPY package*.json ./
RUN npm install --only=production
COPY . .

EXPOSE 8080

HEALTHCHECK CMD wget --quiet --tries=1 --spider http://localhost:8080/ || exit 1
USER node

ENTRYPOINT ["node"]
CMD ["app2.js"]
VOLUME ["/usr/src/app2/logs"]

STOPSIGNAL SIGINT