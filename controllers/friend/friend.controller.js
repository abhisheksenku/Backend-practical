import { isValidObjectId } from "mongoose";
import { catchAsync } from "utils/catchAsync.js";
import ApiError from "../../utils/ApiError.js";
import { Friend } from "../../models/friend.model.js";

export const fetchAllFriends = catchAsync(async (req, res) => {
  // get friends logic
  // const { friendId } = req.params;
  // const { userId } = req.body;
  const userId = req.user._id;
  const { name, sort = "asc" } = req.query;
  try {
    const friends = await Friend.find({
      $or: [{ senderId: userId }, { receiverId: userId }],
      status: "accepted",
    }).populate("senderId receiverId", "name email");
    let result = friends.map((f) => {
      return f.senderId._id.toString() === userId.toString()
        ? f.receiverId
        : f.senderId;
    });
    if (name) {
      result = result.filter((user) =>
        user.name.toLowerCase().includes(name.toLowerCase()),
      );
    }
    result.sort((a, b) => {
      return sort === "asc"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name);
    });
    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

export const sendRequest = catchAsync(async (req, res) => {
  // send friend request logic here
  const senderId = req.user._id;
  const { receiverId } = req.body;
  // const { friendId } = req.params;
  // const { userId } = req.body;
  if (!isValidObjectId(receiverId)) {
    throw new ApiError("receiver is invalid:", 400);
  }
  if (senderId.toString() === receiverId) {
    throw new ApiError("you can't send friend request to yourself", 400);
  }
  try {
    const alreadyFriends = await Friend.findOne({
      $or: [
        { senderId, receiverId, status: "accepted" },
        { senderId: receiverId, receiverId: senderId, status: "accepted" },
      ],
    });
    if (alreadyFriends) {
      throw new ApiError("you are already friends with this user", 400);
    }
    const existing = await Friend.findOne({
      senderId,
      receiverId,
      status: "pending",
    });
    if (existing) {
      throw new ApiError("friend request already sent:", 400);
    }
    const reverse = await Friend.findOne({
      senderId: receiverId,
      receiverId: senderId,
    });
    if (reverse && reverse.status === "pending") {
      throw new ApiError("friend request already sent by the receiver:", 400);
    }
    const sendFriendRequest = await Friend.create({
      senderId,
      receiverId,
      status: "pending",
    });
    return res.status(201).json({
      success: true,
      message: "friend request sent",
      data: sendFriendRequest,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

export const friendRequest = catchAsync(async (req, res) => {
  const { id } = req.params;
  const { action } = req.body;
  const userId = req.user._id;
  if (!isValidObjectId(id)) {
    throw new ApiError("Friend is not vaild:", 400);
  }
  if (!["accept", "reject"].includes(action)) {
    throw new ApiError(
      "Action is not valid. It must be either 'accepted' or 'rejected'.",
      400,
    );
  }
  try {
    const request = await Friend.findById(id);
    if (!request) {
      throw new ApiError("friend request is not vaild:", 400);
    }
    if (request.receiverId.toString() !== userId.toString()) {
      throw new ApiError("you are not authorized to perform this action:", 400);
    }
    if (request.status !== "pending") {
      throw new ApiError("friend request is already processed:", 400);
    }
    request.status = action === "accept" ? "accepted" : "rejected";
    await request.save();
    
    return res.status(200).json({
      success: true,
      message: `friend request ${request.status}`,
      data: request,
    });
  } catch (error) {
    console.log(err);
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});
export const getFriendRequestWithPagination = catchAsync(async (req, res) => {
  // paginate api logic
  // const { friendId } = req.params;
  // const { userId } = req.body;
  const userId = req.user._id;
  const { page = 1, limit = 10 } = req.query;
  if (!isValidObjectId(userId)) {
    throw new ApiError("user is invaild:", 400);
  }
  try {
    const requests = await Friend.find({
      receiverId: userId,
      status: "pending",
    })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate("senderId", "name email");
    return res.status(200).json({
      success: true,
      page: parseInt(page),
      limit: parseInt(limit),
      data: requests,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});
