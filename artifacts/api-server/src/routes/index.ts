import { Router, type IRouter } from "express";
import healthRouter from "./health";
import adminRouter from "./admin";
import servicesRouter from "./services";
import testimonialsRouter from "./testimonials";
import contactRouter from "./contact";

const router: IRouter = Router();

router.use(healthRouter);
router.use(adminRouter);
router.use(servicesRouter);
router.use(testimonialsRouter);
router.use(contactRouter);

export default router;
