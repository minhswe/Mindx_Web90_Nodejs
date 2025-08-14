import path from "path";
import { fileURLToPath } from "url";

export const getDbFilePath = () => {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);

    const dbFile = path.join(__dirname, "data.json");
    return dbFile;
};
