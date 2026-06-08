import rawPortfolioResponse from "./mockPortfolioResponse.json";

const API_BASE_URL = "https://leverageindo.group";

function withAbsoluteAssetUrl(value) {
  if (!value) {
    return value;
  }

  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value;
  }

  if (value.startsWith("/")) {
    return `${API_BASE_URL}${value}`;
  }

  return value;
}

export const MOCK_DATA = rawPortfolioResponse.map((item) => ({
  ...item,
  general_photo: withAbsoluteAssetUrl(item.general_photo),
  gallery: Array.isArray(item.gallery)
    ? item.gallery.map(withAbsoluteAssetUrl)
    : [],
}));

export default MOCK_DATA;
