/** Base UI also accepts a function as `className`. brifl components take a plain string. */
export type WithClassName<Props> = Omit<Props, "className"> & { className?: string };
