import fs from "fs";
import { getDbFilePath } from '../models/dbFile.js';
const dbFile = getDbFilePath();
const data = JSON.parse(fs.readFileSync(dbFile, "utf8"));

export const newOrder = (req, res) => {
    const {orderId, customerId, productId, quantity} = req.body;

    //check quantity
    const product = data.products.find(product => product.id === productId);
    if (!product){
        return res.status(404).json({ message: "Product not found" });
    }
    if (quantity > product.quantity){
        return res.status(400).json({ message: 'Quantity exceeds available stock' });
    }

    //calculate total price
    const totalPrice = product.price * quantity;

    //add new order into orders table
    const newOrder = {
        id: orderId,
        customerId: customerId,
        productId: productId,
        quantity: quantity,
        totalPrice: totalPrice
    }
    //save
    data.orders.push(newOrder);
    fs.writeFileSync(dbFile, JSON.stringify(data, null, 2), 'utf8');
    return res.status(201).json({message: "Order created successfully", order: newOrder});
}

export const updateQuantityInOrder = (req, res) => {
    const orderId = req.params;
    const {quantity} = req.body;
    
    //find order
    const order = data.orders.find(order => order.id === orderId);
    if (!order){
        return res.status(404).json({ message: "Order not found" });
    }
    //find product for price lookup
    const product = data.prodcts.find(product => product.id === order.productId);
    if (quantity > product.quantity){
        return res.status(400).json({message: 'Quantity exceeds available stock'});
    }
    
    //update order
    order.quantity = quantity;
    order.totalPrice = product.price * quantity;
    //save
    fs.writeFileSync(dbFile, JSON.stringify(data, null, 2), 'utf8');
    return res.status(200).json({ message: "Order updated successfully", order });
}