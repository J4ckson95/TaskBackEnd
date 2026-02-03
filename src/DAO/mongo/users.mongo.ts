import { UserModel } from "./models/user.model.js";

interface CreateUserDTO {
  name: string;
  email: string;
  password: string;
}
interface UpdateUserDTO {
  name?: string;
  email?: string;
  isActive?: boolean;
  role?: "user" | "admin";
}
export default class UserRepository {
  async CreateUser(newUser: CreateUserDTO) {
    try {
      return UserModel.create(newUser);
    } catch (error) {
      console.error("Error creating user", error);
      throw error;
    }
  }
  async GetUsers() {
    try {
      return UserModel.find({ isDeleted: false });
    } catch (error) {
      console.error("Error gets Users", error);
      throw error;
    }
  }
  async UpdateUser(id: string, newData: UpdateUserDTO) {
    try {
      return UserModel.findByIdAndUpdate(
        { _id: id, isDeleted: false },
        { $set: newData },
        { new: true },
      );
    } catch (error) {
      console.error(`Error update user with id:${id}`, error);
      throw error;
    }
  }
  async DeleteUser(id: string) {
    try {
      return UserModel.findByIdAndUpdate(
        id,
        { isDeleted: true },
        { new: true },
      );
    } catch (error) {
      console.error("Error deleted user", error);
      throw error;
    }
  }
  async GetUserById(id: string) {
    try {
      const user = await UserModel.findOne({ _id: id, isDeleted: false });
      if (!user) throw new Error("Producto no encontrado");
      return user;
    } catch (error) {
      console.error("Error get user", error);
      throw error;
    }
  }
}
