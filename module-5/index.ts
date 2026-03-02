import { PluginManager } from "./pluginManager";
import { UppercasePlugin } from "./uppercasePlugin";
import { ReversePlugin } from "./reversePlugin";
import { CustomPlugin } from "./customPlugin";

const manager = new PluginManager();

manager.register(new UppercasePlugin());
manager.register(new ReversePlugin());
manager.register(CustomPlugin); // ✔ Works due to structural typing

manager.initializeAll();

const results = manager.runAll("hello world");
console.log(results);
