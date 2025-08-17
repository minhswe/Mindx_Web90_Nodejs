import { Router } from "express";
import { api_endpoints } from "../../common/services/api_endpoints.js";
import { getAllCustomer, getCustomerById, getOrderByCustomerId, createCustomer, deleteCustomer } from "./user.controller.js";
const userRouter = Router();


userRouter.get(`/${api_endpoints.user}`, getAllCustomer);
userRouter.get(`/${api_endpoints.user}/:id`, getCustomerById);
userRouter.get(`/${api_endpoints.user}/:id/orders`, getOrderByCustomerId);
userRouter.post(`/${api_endpoints.user}`, createCustomer);
userRouter.delete(`/${api_endpoints.user}/:id`, deleteCustomer);

export default userRouter;
