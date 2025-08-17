import { createResponse } from "../../common/configs/response.js";
import { api_instance } from "../../common/services/api_instance.js";
import { api_endpoints } from "../../common/services/api_endpoints.js";
import { v4 } from "uuid";
//4. Lấy thông tin các đơn hàng với tổng giá trị trên 10 triệu
export const getOrderByTotalPrice = async (req, res) => {
    const value = 10000000;
    try {
        const result = await api_instance.get(
            `${api_endpoints.order}?totalPrice_gte=${value}`
        );
        createResponse(res, 200, "Orders fetched successfully", result.data);
    } catch (err) {
        createResponse(res, 500, "Failed to fetch orders", err.message);
    }
};

//7. Tạo mới đơn hàng
export const createOrder = async (req, res) => {
    const { customerId, productId, quantity } = req.body;
    //validate request body
    if (Object.keys(req.body).length === 0) {
        return createResponse(res, 400, "Request body cannot be empty");
    }

    //validate request body
    if (!customerId || !productId || !quantity) {
        return createResponse(res, 400, "Missing required fields");
    }

    //validate quantity
    if (quantity <= 0) {
        return createResponse(res, 400, "Quantity must be greater than zero");
    }

    //validate quantity is a number
    if (isNaN(quantity)) {
        return createResponse(res, 400, "Invalid quantity");
    }

    const isCustomer = await api_instance.get(
        `${api_endpoints.user}?id=${customerId}`
    );
    //validate customer
    if (!isCustomer.data.length >= 1) {
        return createResponse(res, 404, "Customer not found");
    }
    //find product to take price
    const product = await api_instance.get(
        `${api_endpoints.product}/${productId}`
    );
    if (!product) {
        return createResponse(res, 404, "Product not found");
    }

    //ensure sufficient product quantity
    if (quantity > product.data.quantity) {
        return createResponse(res, 400, "Insufficient product quantity");
    }
    //generate id for new order
    const id = v4();
    //calculate total price for new order
    const totalPrice = quantity * product.data.price;
    //create new order object
    try {
        const newOrder = {
            id: id,
            customerId: customerId,
            productId: productId,
            quantity: quantity,
            totalPrice: totalPrice,
        };
        //save into db and return new order
        const result = await api_instance.post(
            `${api_endpoints.order}`,
            newOrder
        );
        createResponse(res, 201, "Order created successfully", result.data);

        //minus product quantity
        const updateQuantity = product.data.quantity - quantity;
        await api_instance.patch(`${api_endpoints.product}/${productId}`, {
            quantity: updateQuantity,
        });
    } catch (err) {
        createResponse(res, 500, "Failed to create order", err.message);
    }
};

//8. PUT - Cập nhật số lượng sản phẩm trong đơn hàng
export const updateOrderQuantity = async (req, res) => {
    const { orderId } = req.params;
    const newQuantity = req.body.quantity;

    //validate quantity
    if (newQuantity <= 0) return createResponse(res, 400, "Invalid quantity");

    if (isNaN(newQuantity)) {
        return createResponse(res, 400, "Quantity must be a number");
    }

    //find order
    let order = await api_instance.get(`${api_endpoints.order}?id=${orderId}`);
    if (!order.data.length >= 1) {
        return createResponse(res, 404, "Order not found");
    }
    //handle turn array into object
    order.data = order.data[0];
    //handle quantity update
    const currentOrderQuantity = order.data.quantity;
    //no need to update
    if (currentOrderQuantity === newQuantity) {
        return createResponse(
            res,
            400,
            "Quantity is the same. No need to update"
        );
    }
    //if new quantity greater than current quantity
    if (newQuantity > currentOrderQuantity) {
        const product = await api_instance.get(
            `${api_endpoints.product}/${order.data.productId}`
        );
        const newTotalPrice = newQuantity * product.data.price;
        const updateOrder = {
            orderId: orderId,
            customerId: order.data.customerId,
            productId: order.data.productId,
            quantity: newQuantity,
            totalPrice: newTotalPrice,
        };
        const result = await api_instance.put(
            `${api_endpoints.order}/${orderId}`,
            updateOrder
        );
        createResponse(res, 200, "Order updated successfully", result.data);

        const reUpdateQuantity = newQuantity - currentOrderQuantity;
        await api_instance.patch(
            `${api_endpoints.product}/${order.data.productId}`,
            {
                quantity: product.data.quantity - reUpdateQuantity,
            }
        );
    }
    //if new quantity less than current quantity
    if (newQuantity < currentOrderQuantity) {
        const product = await api_instance.get(
            `${api_endpoints.product}/${order.data.productId}`
        );
        const newTotalPrice = newQuantity * product.data.price;
        const updateOrder = {
            orderId: orderId,
            customerId: order.data.customerId,
            productId: order.data.productId,
            quantity: newQuantity,
            totalPrice: newTotalPrice,
        };
        const result = await api_instance.put(
            `${api_endpoints.order}/${orderId}`,
            updateOrder
        );
        createResponse(res, 200, "Order updated successfully", result.data);

        const reUpdateQuantity = currentOrderQuantity - newQuantity;
        await api_instance.patch(
            `${api_endpoints.product}/${order.data.productId}`,
            {
                quantity: product.data.quantity + reUpdateQuantity,
            }
        );
    }
};
