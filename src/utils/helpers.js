export const getAlbumKey = (product) =>
  product.title.toLowerCase() + "|" + product.artist.toLowerCase();

export const stars = (rating) =>
  "★".repeat(rating) + "☆".repeat(5 - rating);
