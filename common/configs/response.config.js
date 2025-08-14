export const createResponse = (res, code, message, data) => {
    return res.status(code).send({ message: message, data: data });
};
