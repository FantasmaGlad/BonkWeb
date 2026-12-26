import { use } from "react";

export const useLoaded = <T>(value: T | Promise<T>): T =>
  value instanceof Promise ? use(value) : value;
