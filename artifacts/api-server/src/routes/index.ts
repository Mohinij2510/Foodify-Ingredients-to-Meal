import { Router, type IRouter } from "express";
import healthRouter from "./health";
import favoritesRouter from "./favorites";
import reviewsRouter from "./reviews";
import fusionRouter from "./fusion";
import indianFoodRouter from "./indian-food";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/favorites", favoritesRouter);
router.use("/reviews", reviewsRouter);
router.use("/fusion", fusionRouter);
router.use("/indian-food", indianFoodRouter);

export default router;
