import Mongoose from "mongoose";
import config from "../Config/config.js";

export let Users: any;
export let Task: any;

switch (config.PERSISTENSE) {
  case "MONGO": {
    await Mongoose.connect(config.MONGO_URL, { dbName: config.DB_MONGO });
    const UsersMongo = await import("../DAO/mongo/users.mongo.js");
    const TaskMongo = await import("../DAO/mongo/task.mongo.js");
    Users = UsersMongo;
    Task = TaskMongo;
    break;
  }
  default:
    break;
}
