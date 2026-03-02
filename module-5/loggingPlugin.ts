import { type Plugin } from "./plugin";

export class LoggingPlugin implements Plugin {
  name = "logger";

  initialize() {
    console.log("Logger started");
  }

  execute(data: string) {
    console.log("Processing:", data);
    return data;
  }

  cleanup() {
    console.log("Logger shutting down");
  }
}
