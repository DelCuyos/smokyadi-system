import express from 'express';
import orderService from './order.service';

const router = express.Router();

router.get('/', getAll);
router.get('/:id', getById);
router.post('/', create);
router.put('/:id/status', updateStatus);

export default router;

function getAll(req: express.Request, res: express.Response, next: express.NextFunction) {
    orderService.getAll()
        .then(orders => res.json(orders))
        .catch(next);
}

function getById(req: express.Request, res: express.Response, next: express.NextFunction) {
    orderService.getById(req.params.id)
        .then(order => res.json(order))
        .catch(next);
}

function create(req: express.Request, res: express.Response, next: express.NextFunction) {
    orderService.create(req.body)
        .then(order => res.json(order))
        .catch(next);
}

function updateStatus(req: express.Request, res: express.Response, next: express.NextFunction) {
    orderService.updateStatus(req.params.id, req.body.status)
        .then(() => res.json({ message: 'Order status updated successfully' }))
        .catch(next);
}
