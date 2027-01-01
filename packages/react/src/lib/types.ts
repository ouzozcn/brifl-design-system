/** Base UI also accepts a function as `className`. brifl UI components take a plain string. */
export type WithClassName<Props> = Omit<Props, "className"> & { className?: string };
