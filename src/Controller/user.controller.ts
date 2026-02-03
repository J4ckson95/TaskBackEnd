import { Request, Response } from "express";
//import { Users } from "../DAO/factory.js";
export const createUser = async (
  req: Request<{}, {}, CreateUserDTO>,
  res: Response,
) => {
  try {
    const { name, email, password } = req.body;
    console.log(name, email, password);
  } catch (error) {}
};
