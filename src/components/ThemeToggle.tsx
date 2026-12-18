import { useThemeStore } from "../hooks/useThemeStore";
import Icon from "./Icon";

export default function ThemeToggle() {
  const dark = useThemeStore((state) => state.theme === "dark");
  const toggle = useThemeStore((state) => state.toggle);

  return (
    <button className="theme-toggle icon-button" type="button" aria-label="حالت تیره"
      aria-pressed={dark} onClick={toggle} title={dark ? "حالت روشن" : "حالت تیره"}>
      <Icon name={dark ? "sun" : "moon"} size={22} />
    </button>
  );
}
