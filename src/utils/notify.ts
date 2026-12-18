import { create } from "zustand";

export const useNotice = create<{ message: string; sequence: number }>(() => ({ message: "", sequence: 0 }));

export function notify(message: string) {
  useNotice.setState(({ sequence }) => ({ message, sequence: sequence + 1 }));
}
