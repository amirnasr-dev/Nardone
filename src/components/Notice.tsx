import { useEffect } from "react";
import { useNotice } from "../utils/notify";
import Icon from "./Icon";

export function Notice() {
  const { message, sequence } = useNotice();
  useEffect(() => {
    if (!message) return;
    const timeout = window.setTimeout(() => useNotice.setState({ message: "" }), 3200);
    return () => window.clearTimeout(timeout);
  }, [message, sequence]);

  return (
    <div role="status" className="notice" aria-atomic="true">
      {message && <span key={sequence}><Icon name="check" />{message}</span>}
    </div>
  );
}
