import * as service from '../services/transactionService.js';

// Controller: reads the request, calls the service, sends the response
export async function getAll(req, res) {
  res.json(await service.list(req.userId));
}

export async function add(req, res) {
  res.status(201).json(await service.create(req.userId, req.body ?? {}));
}

export async function destroy(req, res) {
  const item = await service.remove(req.userId, req.params.id);
  if (!item) return res.status(404).json({ message: 'Transaction not found' });
  res.json({ id: item._id });
}
