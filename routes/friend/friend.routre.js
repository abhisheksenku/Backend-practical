import { Router } from "express";
import auth from "../../middlewares/auth";
console.log("Friend routes loaded");
import {
  fetchAllFriends,
  friendRequest,
  getFriendRequestWithPagination,
  sendRequest,
} from "../../controllers/friend/friend.controller";

const router = Router();

router.route("/friend").get(auth(),fetchAllFriends);
router.route("/friends").post(auth(),sendRequest);
router.route("/friends-request").get(auth(),getFriendRequestWithPagination);
router.route("/friends-request/:id").put(auth(),friendRequest);

export default router;
