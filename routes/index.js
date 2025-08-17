import { Router } from "express";
import userRouter from "../modules/user/user.route.js";
import orderRouter from "../modules/order/order.route.js";
import productRouter from "../modules/product/product.route.js";
const router = Router();

router.use("/", userRouter);
router.use("/", orderRouter);
router.use("/", productRouter);

export default router;
