import db from '../_helpers/db';

export default {
    getAll,
    getById,
    create,
    update,
    delete: _delete
};

async function getAll() {
    return await db.Product.findAll();
}

async function getById(id: number) {
    return await getProduct(id);
}

async function create(params: any) {
    await db.Product.create(params);
}

async function update(id: number, params: any) {
    const product = await getProduct(id);
    Object.assign(product, params);
    await product.save();
}

async function _delete(id: number) {
    const product = await getProduct(id);
    await product.destroy();
}

async function getProduct(id: number) {
    const product = await db.Product.findByPk(id);
    if (!product) throw 'Product not found';
    return product;
}
