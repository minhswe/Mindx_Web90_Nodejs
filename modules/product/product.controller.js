import { createResponse } from "../../common/configs/response.js";
import { api_instance } from "../../common/services/api_instance.js";
import { api_endpoints } from "../../common/services/api_endpoints.js";

//5. Lọc danh sách sản phẩm theo khoảng giá
export const getProductByPriceRange = async (req, res) => {
    let { minPrice, maxPrice } = req.query;

    //to ensure price range is a valid number to query successfully
    minPrice = minPrice != undefined ? Number(minPrice) : undefined;
    maxPrice = maxPrice != undefined ? Number(maxPrice) : undefined;
    if (
        minPrice === undefined ||
        isNaN(minPrice) ||
        maxPrice === undefined ||
        isNaN(maxPrice)
    ) {
        return createResponse(res, 400, "Invalid price range");
    }

    try {
        const result = await api_instance.get(`${api_endpoints.product}`, {
            params: {
                price_gte: minPrice, //greater and equal to
                price_lte: maxPrice, //less and equal to
            },
        });
        createResponse(res, 200, "Products fetched successfully", result.data);
    } catch (err) {
        createResponse(res, 500, "Internal Server Error", err.message);
    }
};
