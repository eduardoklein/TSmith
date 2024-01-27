export type Order = {
  id: number;
  userId: number;
  productIds?: ProductId[];
};

export type ProductId = {
  id: number;
};

export type OrderRes = {
    id: number,
    userId: number,
    productIds?: number[];
}

export type orderCreated = {
  id?: number,
  userId: number,
  productIds: number[]
};