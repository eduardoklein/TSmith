import OrderModel from "../database/models/order.model";
import ProductModel from "../database/models/product.model";
import { OrderRes, orderCreated } from "../types/Order";
import { ResponseArray } from "../types/Response";

const getAll = async (): Promise<ResponseArray<OrderRes>> => {
  const orderList = await OrderModel.findAll(
    {include: [{ model: ProductModel, as: 'productIds', attributes: ['id']  },],});

  const result = orderList.map((order) => order.dataValues).map((dataVal) => {
    return {
      ...dataVal,
      productIds: dataVal.productIds?.map((prodId) => prodId.id),
    }
  });
  console.log(result);
  return { status: 200, data: result }
}

const create = async (productIds: number[], userId: number) => {
  const { dataValues: { id } } = await OrderModel.create({ userId });
  await ProductModel.update({ orderId: id}, { where: { id: productIds } });
}

export default {
    getAll,
    create
}