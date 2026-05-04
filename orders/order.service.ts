import db from '../_helpers/db';

export default {
    getAll,
    getById,
    create,
    updateStatus
};

async function getAll() {
    return await db.Order.findAll({
        include: [{ model: db.OrderItem, include: [db.Product] }],
        order: [['createdAt', 'DESC']]
    });
}

async function getById(id: string) {
    const order = await db.Order.findByPk(id, {
        include: [{ model: db.OrderItem, include: [db.Product] }]
    });
    if (!order) throw 'Order not found';
    return order;
}

async function create(params: any) {
    const orderParams = params.order;
    if (!orderParams.id) {
        orderParams.id = 'SMK-' + Date.now().toString().slice(-8);
    }
    
    const order = await db.Order.create(orderParams);
    
    if (params.items && params.items.length) {
        for (const item of params.items) {
            await db.OrderItem.create({
                OrderId: order.id,
                ProductId: item.productId,
                quantity: item.quantity,
                price: item.price
            });
            const product = await db.Product.findByPk(item.productId);
            if (product) {
                product.stock_quantity = Math.max(0, product.stock_quantity - item.quantity);
                if (product.stock_quantity === 0) product.inStock = false;
                await product.save();
            }
        }
    }
    
    return order;
}

async function updateStatus(id: string, status: string) {
    const order = await db.Order.findByPk(id);
    if (!order) throw 'Order not found';
    order.status = status;
    await order.save();
}
