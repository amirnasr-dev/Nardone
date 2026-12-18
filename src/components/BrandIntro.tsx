import { useEffect, useState } from "react";
import logo from "../../image/pomegranate-logo-02.svg";

type BrandIntroProps = {
  loading: boolean;
};

export default function BrandIntro({ loading }: BrandIntroProps) {
  const [minimumElapsed, setMinimumElapsed] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setMinimumElapsed(true), 450);
    return () => window.clearTimeout(timer);
  }, []);

  const opening = minimumElapsed && !loading;

  useEffect(() => {
    if (!opening) return;
    const timer = window.setTimeout(() => setFinished(true), 650);
    return () => window.clearTimeout(timer);
  }, [opening]);

  if (finished) return null;

  return (
    <div className={opening ? "brand-intro is-opening" : "brand-intro"} role="status" aria-label="در حال بارگذاری ناردونه">
      <div className="intro-panel intro-panel-right" />
      <div className="intro-panel intro-panel-left" />
      <div className="intro-brand" aria-hidden="true">
        <img src={logo} width="72" height="72" alt="" />
        <span>ناردونه</span>
      </div>
      <div className="intro-seeds" aria-hidden="true"><i /><i /><i /></div>
    </div>
  );
}
