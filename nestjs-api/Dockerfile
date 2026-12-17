FROM node:22.8.0-slim

RUN apt update && \
    apt install openssl procps -y && \
    npm install -g @nestjs/cli@10.4.8

WORKDIR /home/node/app

USER node

CMD ["tail", "-f", "/dev/null"]