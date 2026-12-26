declare module "*?example-code" {
  const code: { source: string; html: string };
  export default code;
}

declare module "virtual:component-props" {
  export interface ComponentProp {
    name: string;
    type: string;
    required: boolean;
    /** Only plain values, such as `"md"` or `false`. */
    defaultValue?: string;
    description: string;
  }
  const docs: Record<string, { description: string; props: ComponentProp[] }>;
  export default docs;
}
