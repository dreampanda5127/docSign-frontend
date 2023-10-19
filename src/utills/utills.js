import clsx from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (classList) => {
  return clsx(twMerge(...classList));
};
export default cn;
