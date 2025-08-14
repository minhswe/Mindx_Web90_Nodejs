import fs from "fs";
import {getDbFilePath} from "../models/dbFile.js";
const dbFile = getDbFilePath();
const data = JSON.parse(fs.readFileSync(dbFile, "utf8"));

import crypto from "crypto";

import { createResponse } from "../common/configs/response.config.js";

export const newCustomer = (req, res) => {
    const { name, email, age } = req.body;
    const isEmailExist = data.customers.some(
        (customer) => customer.email === email
    );
    if (isEmailExist) {
        createResponse(res, 400, "Email already exists", null);
    }

    //gen ID
    const customerId = crypto.randomBytes(16).toString("hex");

    //add new customer into customers table
    const newCustomer = {
        id: customerId,
        name: name,
        email: email,
        age: Number(age),
    };
    //save
    data.customers.push(newCustomer);
    fs.writeFileSync(dbFile, JSON.stringify(data, null, 2), "utf8");
    return res
        .status(201)
        .json({
            message: "Customer created successfully",
            customer: newCustomer,
        });
};

export const deleteCustomer = (req, res) => {
    const customerId = req.params;
    const customer = data.customers.find(
        (customer) => customer.id === customerId
    );
    if (!customer) {
        return res.status(404).json({ message: "Customer not found" });
    }

    //delete customer
    data.customers = data.customers.filter(
        (customer) => customer.id !== customerId
    );
    //save
    fs.writeFileSync(dbFile, JSON.stringify(data, null, 2), "utf8");
    return res.status(200).json({ message: "Customer deleted successfully" });
};
