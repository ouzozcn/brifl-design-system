declare module "*?example-code" {
  const code: { source: string; html: string };
  export default code;
}

declare module "virtual:component-props" {
  interface ComponentProp {
    name: string;
    type?: string;
    required: boolean;
    defaultValue?: unknown;
    description: string;
  }
  const props: Record<string, ComponentProp[]>;
  export default props;
}
