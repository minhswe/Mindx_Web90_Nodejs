import { Router } from "express";
import { api_endpoints } from "../../common/services/api_endpoints.js";
import { getProductByPriceRange } from "./product.controller.js";

const productRouter = Router();

productRouter.get(`/${api_endpoints.product}`, getProductByPriceRange);

export default productRouter;
