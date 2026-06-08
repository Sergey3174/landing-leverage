import { useTelegramSafeAreaTop } from "../hooks/useTelegramSafeAreaTop";
import { useWindowWidth } from "../hooks/useWindowWidth";

function BgWrapper({ children, scrollContainerRef }) {
  const { safeAreaInsetTop, contentSafeAreaInsetTop } =
    useTelegramSafeAreaTop();
  const width = useWindowWidth();
  const applyPaddingTop = width < 768;

  return (
    <div
      className="mx-auto flex max-h-[100dvh] w-full max-w-6xl flex-col overflow-y-auto rounded-[32px] border border-white/10 bg-[var(--panel)] px-4 pb-8 shadow-[var(--shadow)] backdrop-blur-xl no-scrollbar sm:px-6 lg:px-8"
      ref={scrollContainerRef}
      style={{
        paddingTop: applyPaddingTop
          ? `calc(92px + ${safeAreaInsetTop} + ${contentSafeAreaInsetTop})`
          : "32px",
      }}
    >
      {children}
    </div>
  );
}

export default BgWrapper;
