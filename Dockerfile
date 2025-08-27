# Imagen base (Debian + Node 22 LTS)
FROM node:22-alpine

# Directorio de trabajo
WORKDIR /app

# Install dependencies and clean up in a single layer
RUN apk add --no-cache --update bash \
    && npm install -g typescript \
    && npm cache clean --force \
    && rm -rf /var/cache/apk/*

# Actualizar npm y agregar pnpm
RUN npm install -g npm@10.7.0 pnpm@10.15.0

# Copiar el resto del código
COPY . .

# Comando por defecto (ajústalo según tu app)
CMD ["tail", "-f", "/dev/null"]
