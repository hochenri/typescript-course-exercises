import { type Plugin } from "./plugin";

export class PluginManager {
  private plugins: Plugin[] = [];

  register(plugin: Plugin) {
    this.plugins.push(plugin);
  }

  initializeAll() {
    for (const p of this.plugins) {
      p.initialize();
    }
  }

  runAll(data: string): string[] {
    return this.plugins.map((p) => p.execute(data));
  }

  shutdown() {
    for (const p of this.plugins) {
      p.cleanup?.();
    }
  }
}
