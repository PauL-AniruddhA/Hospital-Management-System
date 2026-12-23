export const formatINR = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export const getSellingPrice = (product) =>
  Math.max(0, Number(product?.price ?? product?.mrp ?? 0));

export const getMRP = (product) =>
  Math.max(0, Number(product?.mrp ?? product?.price ?? 0));

export const getDiscountPercent = (product) => {
  const mrp = getMRP(product);
  const price = getSellingPrice(product);
  if (!mrp || price >= mrp) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
};

export const getProductSavings = (product) =>
  Math.max(getMRP(product) - getSellingPrice(product), 0);
