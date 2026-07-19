import { useEffect, useState } from "react";
import logoAsset from "@/assets/aarth-logo.png.asset.json";

export function SplashIntro() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem("ae_splash_shown")) {
      setShow(false);
      return;
    }
    sessionStorage.setItem("ae_splash_shown", "1");
    const t = setTimeout(() => setShow(false), 1900);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;
  return (
    <div className="ae-splash" aria-hidden="true">
      <img src={logoAsset.url} alt="" className="ae-splash-logo" />
    </div>
  );
}
