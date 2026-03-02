import { type Plugin } from "./plugin";

export class UppercasePlugin implements Plugin {
  name = "uppercase";

  initialize() {
    console.log("Uppercase plugin initialized");
  }

  execute(data: string) {
    return data.toUpperCase();
  }
}
