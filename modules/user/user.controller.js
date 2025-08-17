import { createResponse } from "../../common/configs/response.js";
import { api_instance } from "../../common/services/api_instance.js";
import { api_endpoints } from "../../common/services/api_endpoints.js";
import { v4 as uuidv4 } from "uuid";

//1. Viết API để lấy toàn bộ danh sách khách hàng
export const getAllCustomer = async (req, res) => {
    try {
        const result = await api_instance.get(`/${api_endpoints.user}`);
        createResponse(res, 200, "Customers fetched successfully", result.data);
    } catch (err) {
        createResponse(res, 500, "Failed to fetch customers", err.message);
    }
};

//2. Lấy thông tin chi tiết của một khách hàng
export const getCustomerById = async (req, res) => {
    const { id } = req.params;
    if (id === undefined || id === null) {
        return createResponse(res, 400, "Invalid customer ID");
    }

    try {
        const result = await api_instance.get(`/${api_endpoints.user}/${id}`);
        createResponse(res, 200, "Customer fetched successfully", result.data);
    } catch (err) {
        createResponse(res, 500, "Failed to fetch customer", err.message);
    }
};

//3. Lấy danh sách đơn hàng của một khách hàng cụ thể
export const getOrderByCustomerId = async (req, res) => {
    const { id } = req.params;

    //validate customer id
    if (id === undefined || id === null) {
        return createResponse(res, 400, "Invalid customer ID");
    }

    try {
        const result = await api_instance.get(
            `${api_endpoints.order}?customerId=${id}` //query all order by customer id
        );
        createResponse(res, 200, "Order fetched successfully", result.data);
    } catch (err) {
        createResponse(res, 500, "Failed to fetch order", err.message);
    }
};

//to help check id existence
const checkExistId = async (id) => {
    try {
        await api_instance.get(`${api_endpoints.user}/${id}`);
        return true;
    } catch (error) {
        return false;
    }
};

//to help check email existence
const checkExistEmail = async (email) => {
    const result = await api_instance.get(
        `${api_endpoints.user}?email=${email}`
    );
    console.log(result.data);
    return result.data.length > 0;
};

//6. Thêm mới khách hàng
export const createCustomer = async (req, res) => {
    try {
        //validate request body
        if (
            req.body === undefined ||
            req.body === null ||
            Object.keys(req.body).length === 0
        ) {
            return createResponse(res, 400, "Request body cannot be empty");
        }

        //validate needed fields
        const { name, email, age } = req.body;
        if (!name || !email || !age) {
            return createResponse(
                res,
                400,
                "Name, email, and age are required"
            );
        }

        //validate to ensure email is unique for each user
        if (await checkExistEmail(email)) {
            return createResponse(res, 400, "Email already existed");
        }

        //this is to ensure the Id is unique for each user
        let id = uuidv4();
        while (await checkExistId(id)) {
            id = uuidv4();
        }

        //create customer object
        const newCustomer = {
            id: id,
            name: name,
            email: email,
            age: age,
        };

        //save into db and return new customer
        const result = await api_instance.post(
            `${api_endpoints.user}`,
            newCustomer
        );
        createResponse(res, 201, "Customer created successfully", result.data);
    } catch (err) {
        createResponse(res, 500, "Failed to create customer", err.message);
    }
};

//9. DELETE - Xóa khách hàng
export const deleteCustomer = async (req, res) => {
    const { id } = req.params;

    const isCustomer = await api_instance.get(`${api_endpoints.user}?id=${id}`);
    if (isCustomer.data.length === 0) {
        return createResponse(res, 404, "Customer not found");
    }

    try {
        //delete all orders of customer
        const orders = await api_instance.get(
            `${api_endpoints.order}?customerId=${id}`
        );
        // console.log(id);
        // console.log(orders.data);
        // for (const order of orders.data) {
        //     console.log(`Deleting order ${order.id} for customer ${id}`);
        //     await api_instance.delete(`${api_endpoints.order}/${order.id}`);
        // } this way í not working
        await Promise.all(
            orders.data.map((o) =>
                api_instance.delete(`${api_endpoints.order}/${o.id}`)
            )
        ); //this method is actually working
        //finally delete customer
        await api_instance.delete(`${api_endpoints.user}/${id}`);
        return createResponse(res, 200, "Customer deleted successfully");
    } catch (err) {
        createResponse(res, 500, "Failed to delete customer", err.message);
    }
};
