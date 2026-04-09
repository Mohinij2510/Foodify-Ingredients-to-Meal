import { Router, type IRouter } from "express";
import healthRouter from "./health";
import favoritesRouter from "./favorites";
import reviewsRouter from "./reviews";
import fusionRouter from "./fusion";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/favorites", favoritesRouter);
router.use("/reviews", reviewsRouter);
router.use("/fusion", fusionRouter);

export default router;
