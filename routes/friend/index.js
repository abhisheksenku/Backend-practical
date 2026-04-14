import express from 'express';
import authRoutes from './user/auth/auth.route';
import userRoutes from './user/user/user.route';
import friendRoute from './friend.routre';
const router = express.Router();
router.use('/', friendRoute);
// module.exports = router;
export default router;