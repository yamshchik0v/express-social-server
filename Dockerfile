# Используем образ линукс Alpine с версией node 14
FROM node:19.5.0-alpine

# Указываем рабочую директорию
WORKDIR /app

# Скопировать package.json и package-lock.json
COPY package*.json ./

# Установить зависимости с повторными попытками при сетевых ошибках
RUN npm install

# Копируем prisma schema (нужна для генерации клиента)
COPY prisma/schema.prisma ./prisma/schema.prisma

# Генерируем prisma-client (engines будут скачаны здесь с retry)
RUN npx prisma generate || (sleep 5 && npx prisma generate)

# Копируем остальные файлы приложения в контейнер (исключая node_modules и другие файлы из .dockerignore)
COPY . .

# Создаем директорию для загрузок, если её нет
RUN mkdir -p uploads

# Открыть порт в контейнере
EXPOSE 3000

# Запустить сервер
CMD ["npm", "start"]