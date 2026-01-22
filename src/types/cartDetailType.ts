export type TCartProduct = {
          id: number,
          title: string,
          price: number,
          quantity: number,
          total: number,
          discountPercentage: number,
          discountedTotal: number,
          thumbnail: string
        }
export type TCartDetail = {
      id: number,
      products:TCartProduct [],
      total: number,
      discountedTotal: number,
      userId: number, // user id is 5
      totalProducts: number,
      totalQuantity: number
    }