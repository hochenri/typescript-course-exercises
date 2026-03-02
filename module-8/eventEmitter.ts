type Events = {
  "user:login": { userId: string };
  "user:logout": { userId: string };
  "order:created": { orderId: string; amount: number };
};

type Domain = "user" | "order";
type Action = "login" | "logout" | "created";

type EventName = `${Domain}:${Action}`;

type EventNameFromPayload<E, P> = {
  [K in keyof E]: E[K] extends P ? K : never;
}[keyof E];

class EventEmitter<E extends Record<string, any>> {
  private listeners: {
    [K in keyof E]?: Array<(payload: E[K]) => void>;
  } = {};

  on<K extends keyof E>(event: K, handler: (payload: E[K]) => void) {
    (this.listeners[event] ??= []).push(handler);
  }

  emit<K extends keyof E>(event: K, payload: E[K]) {
    this.listeners[event]?.forEach((handler) => handler(payload));
  }
}

const emitter = new EventEmitter<Events>();

emitter.on("user:login", (payload) => {
  console.log(payload.userId); // payload is { userId: string }
});

emitter.emit("user:login", { userId: "123" }); // ✔ OK

emitter.emit("user:login", { id: "123" });
// ❌ Error: missing userId

emitter.on("unknown:event", () => {});
// ❌ Error: event name not allowed
