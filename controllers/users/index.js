import responseHandler from "../../helper/index.js";
import User from "../../models/User.js";

export const getAllUser = async (req, res) => {
  try {
    const userList = await User.find();
    return responseHandler.ok(res, "Users fetched successfully", userList);
  } catch (err) {
    return responseHandler.serverError(res, err);
  }
};
