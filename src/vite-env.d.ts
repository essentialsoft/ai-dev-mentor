/// <reference types="vite/client" />

declare module "*.md" {
  const document: { data: unknown; html: string };
  export default document;
}
