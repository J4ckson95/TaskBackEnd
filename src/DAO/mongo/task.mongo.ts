import { TaskModel } from "./models/task.model.js";

interface CreateTaskDTO {
  title: string;
  description: string;
  status: "pending" | "in-progress" | "done";
  priority: "low" | "medium" | "high";
}
interface UpdateTaskDTO {
  title?: string;
  description?: string;
  status?: "pending" | "in-progress" | "done";
  priority?: "low" | "medium" | "high";
  isDeleted?: boolean;
}
export default class TaskRepository {
  async CreateTask(newTask: CreateTaskDTO) {
    try {
      return await TaskModel.create(newTask);
    } catch (error) {
      console.error("Error creating the task", error);
      throw error;
    }
  }
  async GetTask() {
    try {
      return TaskModel.find({ isDeleted: false });
    } catch (error) {
      console.error("Error getTask", error);
      throw error;
    }
  }
  async UpdateTask(id: string, newData: UpdateTaskDTO) {
    try {
      return TaskModel.findByIdAndUpdate(
        { _id: id, isDeleted: false },
        { $set: newData },
        { new: true },
      );
    } catch (error) {
      console.error(`Error Update task:${id}`, error);
      throw error;
    }
  }
  async DeleteTask(id: string) {
    try {
      return TaskModel.findByIdAndUpdate(
        id,
        { isDeleted: true },
        { new: true },
      );
    } catch (error) {
      console.error(`Error Update task:${id}`, error);
      throw error;
    }
  }
}
