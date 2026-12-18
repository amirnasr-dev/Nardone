import { useEffect, useEffectEvent, type RefObject } from "react";

// WebKit can blur an input without focusing the button that received the tap.
export function useDismissOutside(root: RefObject<HTMLElement | null>, dismiss: () => void) {
  const onDismiss = useEffectEvent(dismiss);
  useEffect(() => {
    function outside(event: Event) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) onDismiss();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [root]);
}
