const express = require('express');
const { customers, orders, products } = require("./data")

const app = express();
const PORT = 8080;

app.get('/', (req, res) => {
    res.send('Hello, Express server!');
});

//1. Viết API để lấy toàn bộ danh sách khách hàng.
const getAllCustomers = (req, res) => {
    res.json(customers);
};


//2. Lấy thông tin chi tiết của một khách hàng
const getCustomerById = (req, res) => {
    const customerId = req.params.id;
    console.log(customerId);
    res.json(customers.find(customer => customer.id === customerId));
}

//3. Lấy danh sách đơn hàng của một khách hàng cụ thể
const getOrdersByCustomerId = (req, res) => {
    const customerId = req.params.id;
    const customerOrders = orders.filter(order => order.customerId === customerId);
    res.json(customerOrders);
}

//4. Lấy thông tin các đơn hàng với tổng giá trị trên 10 triệu
const getHighValueOrders = (req, res) => {
    const highValueOrders = orders.filter(order => order.totalPrice > 10000000);
    res.json(highValueOrders);
}

//5. Lọc danh sách sản phẩm theo khoảng giá
const getProductsByPriceRange = (req, res) => {
    const { minPrice, maxPrice } = req.query;
    const filteredProducts = products.filter(product => product.price >= minPrice && product.price <= maxPrice);
    res.json(filteredProducts);
}

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

//routes
app.get('/customers', getAllCustomers);
app.get("/customers/:id", getCustomerById);
app.get("/customers/:id/orders", getOrdersByCustomerId);
app.get("/orders/highvalue", getHighValueOrders);
app.get("/products", getProductsByPriceRange);