import { Router } from "express";
import UserController from "./app/controllers/UserController.js";
import SessionController from "./app/controllers/SessionController.js";
import ProductController from "./app/controllers/ProductController.js";
import multer from "multer";
import multerConfig from "./config/multer.cjs";
import authMiddleware from "./middlewares/auth.js";
import CategoryController from "./app/controllers/CategoryController.js";
import adminMiddleware from "./middlewares/admin.js";

const routes = new Router();
const upload = multer(multerConfig)

//metodos HTTP ->
/*
POST -> CRIAR
PUT/PATCH -> ATUALIZAR
GET -> BUSCAR
DELETE -> DELETAR

*/

routes.post('/users', UserController.store);
routes.post('/session', SessionController.store);

routes.use( authMiddleware);// tudo que estiver abaixo vao exigir o token
routes.post('/products', adminMiddleware, upload.single('file'),ProductController.store);
routes.put('/products/:id', adminMiddleware, upload.single('file'),ProductController.update);
routes.get('/products', ProductController.index);

routes.post('/categories', adminMiddleware, CategoryController.store);
routes.get('/categories', CategoryController.index);

export default routes