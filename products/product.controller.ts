import express from 'express';
import productService from './product.service';

const router = express.Router();

router.get('/', getAll);
router.get('/:id', getById);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', _delete);

export default router;

function getAll(req: express.Request, res: express.Response, next: express.NextFunction) {
    productService.getAll()
        .then(products => res.json(products))
        .catch(next);
}

function getById(req: express.Request, res: express.Response, next: express.NextFunction) {
    productService.getById(Number(req.params.id))
        .then(product => res.json(product))
        .catch(next);
}

function create(req: express.Request, res: express.Response, next: express.NextFunction) {
    productService.create(req.body)
        .then(() => res.json({ message: 'Product created successfully' }))
        .catch(next);
}

function update(req: express.Request, res: express.Response, next: express.NextFunction) {
    productService.update(Number(req.params.id), req.body)
        .then(() => res.json({ message: 'Product updated successfully' }))
        .catch(next);
}

function _delete(req: express.Request, res: express.Response, next: express.NextFunction) {
    productService.delete(Number(req.params.id))
        .then(() => res.json({ message: 'Product deleted successfully' }))
        .catch(next);
}
