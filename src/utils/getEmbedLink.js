export const getEmbedLink = (link) => {
  if (!link) return "";

  try {
    const url = new URL(link);
    let videoId = "";

    // 1️⃣ Формат https://youtu.be/VIDEO_ID
    if (url.hostname === "youtu.be") {
      videoId = url.pathname.slice(1);
    }
    // 2️⃣ Формат https://www.youtube.com/watch?v=VIDEO_ID
    else if (url.searchParams.has("v")) {
      videoId = url.searchParams.get("v");
    }
    // 3️⃣ Формат https://www.youtube.com/embed/VIDEO_ID
    else if (url.pathname.startsWith("/embed/")) {
      videoId = url.pathname.split("/embed/")[1];
    }
    // 4️⃣ Формат https://youtube.com/shorts/VIDEO_ID
    else if (url.pathname.startsWith("/shorts/")) {
      videoId = url.pathname.split("/shorts/")[1];
    }

    if (!videoId) return "";

    return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1&autoplay=1&mute=1`;
  } catch {
    return "";
  }
};
