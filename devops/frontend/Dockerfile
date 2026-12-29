# Estágio de Build
FROM node:14.21.3-alpine AS build
WORKDIR /app

# 1. Copia o manifesto
COPY package.json ./

# 2. Instalação com "Force Fix" para o Babel
# Removemos o cache, instalamos as dependências e depois forçamos o Babel correto
RUN npm cache clean --force && \
    npm install --legacy-peer-deps && \
    npm install @babel/core@^7.16.0 --save-dev

# 3. Copia o restante do código
COPY . .

# 4. Desativa CI e resolve problema de memória (comum em builds React v4)
ENV CI=false
ENV NODE_OPTIONS=--max_old_space_size=4096

# 5. Executa o build
RUN npm run build

# Estágio de Produção (Nginx)
FROM nginx:stable-alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
