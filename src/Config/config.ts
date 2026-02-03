import dotenv from "dotenv";
dotenv.config();
function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Variable de entorno name:${name} no definida`);
  return value;
}
const config = {
  PORT: process.env.PORT,
  MONGO_URL: required("MONGO_URL"),
  DB_MONGO: required("DB_MONGO"),
  PERSISTENSE: process.env.PERSISTENSE ?? "MONGO",
};
export default config;
