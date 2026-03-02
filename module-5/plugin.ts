export interface Plugin {
  name: string;
  initialize(): void;
  execute(data: string): string;
  cleanup?(): void;
}
