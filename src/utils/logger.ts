import pino from "pino";

const isProduction = process.env.NODE_ENV === "production";
const isDev = process.env.NODE_ENV === "dev";

const pinoInstance = pino(
  isProduction
    ? { level: "info" }
    : {
        level: "debug",
        transport: {
          target: "pino-pretty",
          options: {
            colorize: true,
            translateTime: "SYS:standard",
            ignore: "pid,hostname",
          },
        },
      }
);

export class Logger {
  static info(message: string, data?: object) {
    if (data) {
      pinoInstance.info(data, message);
    } else {
      pinoInstance.info(message);
    }
  }

  static error(message: string, data?: object) {
    if (data) {
      pinoInstance.error(data, message);
    } else {
      pinoInstance.error(message);
    }
  }

  static warn(message: string, data?: object) {
    if (data) {
      pinoInstance.warn(data, message);
    } else {
      pinoInstance.warn(message);
    }
  }

  static debug(message: string, data?: object) {
    if (!isDev) return;
    if (data) {
      pinoInstance.debug(data, message);
    } else {
      pinoInstance.debug(message);
    }
  }
}
