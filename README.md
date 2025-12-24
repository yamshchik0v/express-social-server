# Express Social Media API

RESTful API для социальной сети, построенная на Express.js с использованием MongoDB и Prisma ORM.

## 🚀 Возможности

- **Аутентификация пользователей**: регистрация, авторизация с JWT токенами
- **Управление профилем**: создание, обновление и просмотр профилей пользователей
- **Посты**: создание, просмотр и удаление постов
- **Комментарии**: добавление и удаление комментариев к постам
- **Лайки**: возможность лайкать посты
- **Подписки**: система подписок (follow/unfollow) между пользователями
- **Аватары**: автоматическая генерация аватаров при регистрации

## 📋 Требования

- Node.js (версия 14 или выше)
- MongoDB (локально или облачная версия)
- pnpm, npm или yarn

## 🛠️ Установка

1. Клонируйте репозиторий:
```bash
git clone <repository-url>
cd express-api
```

2. Установите зависимости:
```bash
pnpm install
# или
npm install
# или
yarn install
```

3. Настройте переменные окружения:
Создайте файл `.env` в корне проекта:
```env
DATABASE_URL="mongodb://localhost:27017/social-media"
SECRET_KEY="your-secret-key-here"
PORT=3001
```

4. Настройте Prisma:
```bash
pnpm prisma generate
```

5. Примените миграции (если необходимо):
```bash
pnpm prisma migrate dev
```

## 🏃 Запуск

### Режим разработки
```bash
pnpm dev
# или
npm run dev
# или
yarn dev
```

### Продакшн режим
```bash
pnpm start
# или
npm start
# или
yarn start
```

Сервер запустится на порту, указанном в переменной окружения `PORT` (по умолчанию 3001).

## 📚 API Endpoints

### Аутентификация

#### Регистрация
```
POST /api/register
Body: {
  "email": "user@example.com",
  "password": "password123",
  "name": "Имя пользователя"
}
```

#### Вход
```
POST /api/login
Body: {
  "email": "user@example.com",
  "password": "password123"
}
Response: {
  "token": "jwt-token",
  "user": { ... }
}
```

### Пользователи

#### Получить текущего пользователя
```
GET /api/current
Headers: Authorization: Bearer <token>
```

#### Получить пользователя по ID
```
GET /api/users/:id
Headers: Authorization: Bearer <token>
```

#### Обновить профиль
```
PUT /api/users/:id
Headers: Authorization: Bearer <token>
Body: {
  "name": "Новое имя",
  "bio": "О себе",
  "location": "Город",
  "dateOfBirth": "1990-01-01"
}
```

### Посты

#### Создать пост
```
POST /api/posts
Headers: Authorization: Bearer <token>
Body: {
  "content": "Текст поста"
}
```

#### Получить все посты
```
GET /api/posts
Headers: Authorization: Bearer <token>
```

#### Получить пост по ID
```
GET /api/posts/:id
Headers: Authorization: Bearer <token>
```

#### Удалить пост
```
DELETE /api/posts/:id
Headers: Authorization: Bearer <token>
```

### Комментарии

#### Создать комментарий
```
POST /api/comments
Headers: Authorization: Bearer <token>
Body: {
  "content": "Текст комментария",
  "postId": "post-id"
}
```

#### Удалить комментарий
```
DELETE /api/comments/:id
Headers: Authorization: Bearer <token>
```

### Лайки

#### Лайкнуть пост
```
POST /api/likes
Headers: Authorization: Bearer <token>
Body: {
  "postId": "post-id"
}
```

#### Убрать лайк
```
DELETE /api/likes/:id
Headers: Authorization: Bearer <token>
```

### Подписки

#### Подписаться на пользователя
```
POST /api/follow
Headers: Authorization: Bearer <token>
Body: {
  "followingId": "user-id"
}
```

#### Отписаться от пользователя
```
DELETE /api/unfollow/:id
Headers: Authorization: Bearer <token>
```

## 🔐 Аутентификация

Большинство эндпоинтов требуют JWT токен в заголовке Authorization:
```
Authorization: Bearer <your-jwt-token>
```

Токен получается при успешной авторизации через `/api/login`.

## 📁 Структура проекта

```
express-api/
├── bin/
│   └── www                 # Точка входа сервера
├── controllers/            # Контроллеры для обработки запросов
│   ├── user-controller.js
│   ├── post-controller.js
│   ├── comment-controller.js
│   ├── like-controller.js
│   └── follow-controller.js
├── middleware/
│   └── auth.js            # Middleware для JWT аутентификации
├── prisma/
│   ├── schema.prisma      # Схема базы данных
│   └── prisma-client.js   # Prisma клиент
├── routes/
│   └── index.js           # Определение маршрутов
├── uploads/               # Загруженные файлы (аватары)
├── app.js                 # Основной файл Express приложения
└── package.json
```

## 🗄️ База данных

Проект использует MongoDB с Prisma ORM. Модели данных:

- **User**: пользователи с профилями
- **Post**: посты пользователей
- **Comment**: комментарии к постам
- **Like**: лайки постов
- **Follows**: связи подписок между пользователями

## 🛡️ Безопасность

- Пароли хешируются с помощью bcryptjs
- JWT токены для аутентификации
- Валидация входных данных
- Защита маршрутов через middleware

## 📝 Переменные окружения

| Переменная | Описание | Обязательная |
|-----------|----------|--------------|
| `DATABASE_URL` | URL подключения к MongoDB | Да |
| `SECRET_KEY` | Секретный ключ для JWT | Да |
| `PORT` | Порт сервера (по умолчанию 3001) | Нет |

## 🧪 Технологии

- **Express.js** - веб-фреймворк
- **Prisma** - ORM для работы с базой данных
- **MongoDB** - база данных
- **JWT** - аутентификация
- **bcryptjs** - хеширование паролей
- **Multer** - загрузка файлов
- **jdenticon** - генерация аватаров

