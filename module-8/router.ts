type Routes = {
  "/users": void;
  "/users/:id": { id: string };
  "/orders/:orderId/items/:itemId": { orderId: string; itemId: string };
};

type ExtractParams<Path extends string> =
  Path extends `${string}:${infer Param}/${infer Rest}`
    ? { [K in Param | keyof ExtractParams<Rest>]: string }
    : Path extends `${string}:${infer Param}`
      ? { [K in Param]: string }
      : {};

type Paths = "/users" | "/users/:id" | "/orders/:orderId/items/:itemId";

type RoutesFromPaths = {
  [P in Paths]: ExtractParams<P>;
};

class Router<R extends Record<string, any>> {
  private handlers: {
    [K in keyof R]?: (params: R[K]) => void;
  } = {};

  on<K extends keyof R>(path: K, handler: (params: R[K]) => void) {
    this.handlers[path] = handler;
  }

  navigate<K extends keyof R>(path: K, params: R[K]) {
    this.handlers[path]?.(params);
  }
}

const router = new Router<Routes>();

router.on("/users/:id", (params) => {
  console.log(params.id); // typed as string
});

router.navigate("/users/:id", { id: "123" }); // ✔ OK

router.navigate("/users/:id", { userId: "123" });
// ❌ Error: wrong param name

router.navigate("/unknown", {});
// ❌ Error: route not defined
