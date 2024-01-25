export type Order = {
  id: number;
  userId: number;
  productId?: ProductId[];
};

export type ProductId = {
  id: number;
};