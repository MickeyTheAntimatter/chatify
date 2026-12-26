import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const envDirectory = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(envDirectory, "../../.env") });

export const env = process.env;