import { useEffect, useState } from "react";
import logo from "../../image/pomegranate-logo-02.svg";

type BrandIntroProps = {
  loading: boolean;
};

export default function BrandIntro({ loading }: BrandIntroProps) {
  const [minimumElapsed, setMinimumElapsed] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setMinimumElapsed(true);
      return;
    }
    const timer = window.setTimeout(() => setMinimumElapsed(true), 450);
    return () => window.clearTimeout(timer);
  }, []);

  const fading = minimumElapsed && !loading;

  useEffect(() => {
    if (!fading) return;
    const timer = window.setTimeout(() => setFinished(true), 250);
    return () => window.clearTimeout(timer);
  }, [fading]);

  if (finished) return null;

  return (
    <div className={fading ? "brand-intro is-fading" : "brand-intro"}
      role="status" aria-label="در حال بارگذاری ناردونه">
      <div className="intro-loader" aria-hidden="true">
        <img src={logo} width="72" height="72" alt="" />
      </div>
    </div>
  );
}

