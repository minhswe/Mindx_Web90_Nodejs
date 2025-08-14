import express from "express";
const app = express();
app.use(express.json());
const PORT = 8080;

import Router from "router";
const router = Router();

import {newCustomer, deleteCustomer} from "./controllers/customer.controller.js";
import { newOrder, updateQuantityInOrder } from "./controllers/order.controller.js";

//6
router.post("/customers", newCustomer);
//7
router.post("/orders", newOrder);
//8
router.put("/orders/:id", updateQuantityInOrder);
//9
router.delete("/customers/:id", deleteCustomer);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
