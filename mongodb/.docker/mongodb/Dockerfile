FROM mongo:8.0.3

ENV MONGO_REPLICA_PORT=27017
ENV MONGO_REPLICA_HOST=localhost

CMD mongod \
    --port ${MONGO_REPLICA_PORT} \
    --replSet rs0 \
    --bind_ip_all & \
    MONGOD_PID=$!; \
    \
    echo "Aguardando MongoDB iniciar..."; \
    until mongosh --port ${MONGO_REPLICA_PORT} --eval "db.adminCommand('ping')" >/dev/null 2>&1; do \
        sleep 1; \
    done; \
    \
    echo "Verificando Replica Set..."; \
    REPL_STATUS=$(mongosh --port ${MONGO_REPLICA_PORT} --quiet --eval "try { rs.status().ok } catch(e) { 0 }"); \
    \
    if [ "$REPL_STATUS" != "1" ]; then \
        echo "Inicializando Replica Set..."; \
        mongosh --port ${MONGO_REPLICA_PORT} --eval "rs.initiate({ \
            _id: 'rs0', \
            members: [{ \
                _id: 0, \
                host: '${MONGO_REPLICA_HOST}:${MONGO_REPLICA_PORT}' \
            }] \
        })"; \
    else \
        echo "Replica Set já inicializado."; \
    fi; \
    \
    echo "Aguardando PRIMARY..."; \
    until mongosh --port ${MONGO_REPLICA_PORT} --quiet --eval "db.hello().isWritablePrimary" | grep -q true; do \
        sleep 1; \
    done; \
    \
    echo "Criando usuário root se necessário..."; \
    mongosh --port ${MONGO_REPLICA_PORT} --quiet --eval " \
        var admin = db.getSiblingDB('admin'); \
        if (!admin.getUser('${MONGO_INITDB_ROOT_USERNAME}')) { \
            admin.createUser({ \
                user: '${MONGO_INITDB_ROOT_USERNAME}', \
                pwd: '${MONGO_INITDB_ROOT_PASSWORD}', \
                roles: [{ role: 'root', db: 'admin' }] \
            }); \
        } \
    "; \
    \
    echo "MongoDB Replica Set ONLINE"; \
    wait $MONGOD_PID;