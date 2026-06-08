import { useEffect, useState } from "react";

export function useTelegramSafeAreaTop() {
  const [safeArea, setSafeArea] = useState({
    safeAreaInsetTop: "0px",
    contentSafeAreaInsetTop: "0px",
  });

  useEffect(() => {
    // const root = document.documentElement;
    // const computed = getComputedStyle(root);

    // if (!computed.getPropertyValue("--tg-safe-area-inset-top")) {
    //   root.style.setProperty("--tg-safe-area-inset-top", "24px");
    // }

    // if (!computed.getPropertyValue("--tg-content-safe-area-inset-top")) {
    //   root.style.setProperty("--tg-content-safe-area-inset-top", "12px");
    // }

    const update = () => {
      const styles = getComputedStyle(document.documentElement);
      const safeAreaInsetTop =
        styles.getPropertyValue("--tg-safe-area-inset-top").trim() || "0px";
      const contentSafeAreaInsetTop =
        styles.getPropertyValue("--tg-content-safe-area-inset-top").trim() ||
        "0px";

      setSafeArea({ safeAreaInsetTop, contentSafeAreaInsetTop });
    };

    update();

    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);

    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
    };
  }, []);

  return safeArea;
}
