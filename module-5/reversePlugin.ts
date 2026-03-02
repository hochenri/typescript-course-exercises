import { type Plugin } from "./plugin";

export class ReversePlugin implements Plugin {
  name = "reverse";

  initialize() {
    console.log("Reverse plugin initialized");
  }

  execute(data: string) {
    return data.split("").reverse().join("");
  }
}
