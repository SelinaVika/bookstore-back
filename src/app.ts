import express from 'express';
import ProductsRoutes from './routes/ProductsRoutes';
import CategoriesRoutes from './routes/CategoriesRoutes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

// app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// Routes
app.use('/api/v1/products', ProductsRoutes);
app.use('/api/v1/categories', CategoriesRoutes);

// app.get("/api/v1/analogs", (req, res) => {res.send('Hello World!')}); // метод получения аналогов товара

// app.get("/api/v1/wishlist", (req, res) => {console.log(req)}); // метод получения списка избранного
// app.put("/api/v1/wishlist", (req, res) => {console.log(req)}); // метод добавление в список избранного
// app.delete("/api/v1/wishlist/:bookId", (req, res) => {console.log(req)}); // метод удаления из списка избранного

// app.get("/api/v1/cart", (req, res) => {console.log(req)}); // метод получения списка корзины
// app.put("/api/v1/cart", (req, res) => {console.log(req)}); // метод добавление в список корзины
// app.delete("/api/v1/cart/:bookId", (req, res) => {console.log(req)}); // метод удаления из корзины

// app.post("/api/v1/oder", (req, res) => {console.log(req)}); // создание заказа
// app.get("/api/v1/orders/:orderId", (req, res) => {console.log(req)}); // метод получения инф по заказу
// app.put("/api/v1/orders/:orderId", (req, res) => {console.log(req)}); // метод изменения заказа
// app.get("/api/v1/orders/:orderId/cansel", (req, res) => {console.log(req)}); // метод изменения заказа

// app.get("/api/v1/natifications", (req, res) => {console.log(req)}); // получение уведомлений

// app.post("/api/v1/auth", (req, res) => {console.log(req)}); // авторизация
// app.post("/api/v1/register", (req, res) => {console.log(req)}); // регистрация
// app.get("/api/v1/profile", (req, res) => {console.log(req)}); // получение данных профиля пользователя
// app.post("/api/v1/profile", (req, res) => {console.log(req)}); // изменение профиля пользователя

// app.get("/api/v1/reviews", (req, res) => {console.log(req)}); // метод получения комментов
// app.post("/api/v1/reviews", (req, res) => {console.log(req)}); // метод добавление в список комментов
// app.delete("/api/v1/reviews/:reviewId", (req, res) => {console.log(req)}); // метод удаления из списка комментов

// // Для админа

// app.get("/api/v1/admin/products", (req, res) => {console.log(req)}); // метод получения списка товаров админки
// app.put("/api/v1/admin/products/:bookId", (req, res) => {console.log(req)}); // метод изменения товаров админки
// app.get("/api/v1/admin/products/:bookId", (req, res) => {console.log(req)}); // метод получения товара админки
// app.delete("/api/v1/admin/products/:bookId", (req, res) => {console.log(req)}); // метод удаления товара админки

// app.get("/api/v1/admin/orders", (req, res) => {console.log(req)}); // метод получения инф по списку заказов админки
// app.get("/api/v1/admin/orders/:orderId", (req, res) => {console.log(req)}); // метод получения инф по заказу админки
// app.put("/api/v1/admin/orders/:orderId", (req, res) => {console.log(req)}); // метод изменения заказа админки
// app.delete("/api/v1/admin/orders/:orderId", (req, res) => {console.log(req)}); // метод удаления заказа админки

// app.get("/api/v1/admin/users", (req, res) => {console.log(req)}); // получение списка пользователей для админки
// app.get("/api/v1/admin/users/:userId", (req, res) => {console.log(req)}); // получение данных профиля пользователя для админки
// app.post("/api/v1/admin/users/:userId", (req, res) => {console.log(req)}); // изменение профиля пользователя для админки
// app.delete("/api/v1/admin/users/:userId", (req, res) => {console.log(req)}); // удаление пользователей по id

// app.get("/api/v1/admin/banners", (req, res) => {console.log(req)}); // получение списка баннеров для админки
// app.get("/api/v1/admin/banners/:bannerId", (req, res) => {console.log(req)}); // получение данных баннеров для админки
// app.post("/api/v1/admin/banners/:bannerId", (req, res) => {console.log(req)}); // изменение баннеров для админки
// app.delete("/api/v1/admin/banners/:bannerId", (req, res) => {console.log(req)}); // удаление баннеров по id

// app.get("/api/v1/admin/reviews", (req, res) => {console.log(req)}); // получение списка пользователей для админки
// app.get("/api/v1/admin/reviews/:reviewId", (req, res) => {console.log(req)}); // получение данных профиля пользователя для админки
// app.post("/api/v1/admin/reviews/:reviewId", (req, res) => {console.log(req)}); // изменение профиля пользователя для админки
// app.delete("/api/v1/admin/reviews/:reviewId", (req, res) => {console.log(req)}); // удаление пользователей по id

// Global error handler (should be after routes)
app.use(errorHandler);

export default app;
