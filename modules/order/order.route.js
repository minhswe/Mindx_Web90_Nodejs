import { Router } from "express";
import { api_endpoints } from "../../common/services/api_endpoints.js";
import { getOrderByTotalPrice, createOrder, updateOrderQuantity} from "./order.controller.js";

const orderRouter = Router();

orderRouter.get(`/${api_endpoints.order}/highvalue`, getOrderByTotalPrice);
orderRouter.post(`/${api_endpoints.order}`, createOrder);
orderRouter.put(`/${api_endpoints.order}/:orderId`, updateOrderQuantity);

export default orderRouter;
