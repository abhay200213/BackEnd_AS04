import morgan from "morgan";
import { accessLogStream } from "../utils/logger";

export const requestLogger = morgan("combined", {
  stream: accessLogStream,
});