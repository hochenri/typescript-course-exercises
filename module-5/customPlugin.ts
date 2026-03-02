export const CustomPlugin = {
  name: "custom",
  initialize() {
    console.log("Custom plugin ready");
  },
  execute(data: string) {
    return `*** ${data} ***`;
  },
};
