import { useState, useEffect } from "react";
import { getEmbedLink } from "../utils/getEmbedLink";

const DraggableVideo = ({ link }) => {
  const [size, setSize] = useState({ width: 300, height: 168 });
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  const updateSizeAndPos = () => {
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    const mobile = screenWidth < 1280;
    setIsMobile(mobile);

    if (mobile) {
      const width = 180;
      const height = 130;
      setSize({ width, height });
      setPos({
        x: screenWidth - width - 20,
        y: screenHeight - height - 20,
      });
    } else {
      const width = (screenWidth - 800 - 60) / 2;
      const height = (width * 9) / 16;
      setSize({ width, height });
      setPos({
        x: screenWidth - width - 20,
        y: (screenHeight - height) / 2,
      });
    }
  };

  useEffect(() => {
    updateSizeAndPos();
    window.addEventListener("resize", updateSizeAndPos);
    return () => window.removeEventListener("resize", updateSizeAndPos);
  }, []);

  const [isTouching, setIsTouching] = useState(false);
  const [startTouch, setStartTouch] = useState({ x: 0, y: 0 });

  const handleStart = (clientX, clientY, isTouch = false) => {
    setDragging(true);
    setOffset({ x: clientX - pos.x, y: clientY - pos.y });
    if (isTouch) {
      setIsTouching(true);
      setStartTouch({ x: clientX, y: clientY });
    }
  };

  const handleMouseDown = (e) => handleStart(e.clientX, e.clientY);
  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      handleStart(e.touches[0].clientX, e.touches[0].clientY, true);
    }
  };

  useEffect(() => {
    const handleMove = (x, y) => {
      const maxX = window.innerWidth - size.width;
      const maxY = window.innerHeight - size.height;

      let newX = x - offset.x;
      let newY = y - offset.y;

      newX = Math.max(0, Math.min(newX, maxX));
      newY = Math.max(0, Math.min(newY, maxY));

      setPos({ x: newX, y: newY });
    };

    const handleMouseMove = (e) => {
      if (dragging) handleMove(e.clientX, e.clientY);
    };

    const handleTouchMove = (e) => {
      if (isTouching && e.touches.length === 1) {
        const touch = e.touches[0];
        const dx = Math.abs(touch.clientX - startTouch.x);
        const dy = Math.abs(touch.clientY - startTouch.y);

        // Игнорируем небольшие движения, чтобы не мешать тапам
        if (dx < 5 && dy < 5) return;

        handleMove(touch.clientX, touch.clientY);
        e.preventDefault(); // блокируем скролл
      }
    };

    const handleEnd = () => {
      setDragging(false);
      setIsTouching(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleEnd);
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("touchend", handleEnd);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleEnd);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleEnd);
    };
  }, [dragging, offset, size, isTouching, startTouch]);

  const embedLink = getEmbedLink(link);

  return (
    <div
      style={{
        top: pos.y,
        left: pos.x,
        width: size.width,
        height: size.height,
        zIndex: 50,
        transition: dragging ? "none" : "top 0.2s, left 0.2s",
      }}
      className="absolute cursor-grab select-none"
    >
      {isMobile && (
        <div className="w-full relative h-7">
          {" "}
          <div
            className="bg-black opacity-50 rounded-md w-6 h-6 absolute right-0 flex justify-center items-center"
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
          >
            {" "}
            <span className="text-white text-lg select-none">≡</span>
          </div>
        </div>
      )}

      <div
        className={`w-full ${
          isMobile ? "h-[calc(100%-1.25rem)]" : "h-full"
        } rounded-lg border-2 border-gray-300 overflow-hidden bg-black shadow-lg`}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        <iframe
          className="w-full h-full"
          src={embedLink}
          title="YouTube video"
          allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
};

export default DraggableVideo;
