import {
  Router, Request, Response, NextFunction,
} from 'express';
import ERROR_DATA from '../constants/error_codes';
import Card from '../models/card';

const cardsRouter = Router();

cardsRouter.get('/', (req: Request, res: Response) => Card.find({})
  .then((cards) => res.status(200).send(cards))
  .catch(() => res.status(500).send({ message: 'Произошла ошибка' })));

cardsRouter.post('/', (req: Request, res: Response, next: NextFunction) => {
  const { name, link } = req.body;

  if (!name || !link) {
    return next({
      code: ERROR_DATA.INVALID_DATA.code,
      message: ERROR_DATA.INVALID_DATA.message,
    });
  }

  return Card.create({
    name,
    link,
    // @ts-ignore
    owner: req.user._id,
  })
    .then((card) => res.status(200).send(card))
    .catch((error) => next(error));
});

cardsRouter.delete('/:cardId', (req: Request, res: Response, next: NextFunction) => {
  const { cardId } = req.params;

  return Card.deleteOne({ _id: cardId }, {})
    .then((card) => {
      if (!card) {
        return next({
          code: ERROR_DATA.CARD_NOT_FOUND.code,
          message: ERROR_DATA.CARD_NOT_FOUND.message,
        });
      }
      return res.status(204).send();
    })
    .catch((error) => next(error));
});

cardsRouter.put('/:cardId/likes', (req: Request, res: Response, next: NextFunction) => {
  const { cardId } = req.params;

  return Card.findByIdAndUpdate(
    cardId,
    // @ts-ignore
    { $addToSet: { likes: req.user._id } },
    { new: true },
  )
    .then((card) => {
      if (!card) {
        return next({
          code: ERROR_DATA.CARD_NOT_FOUND.code,
          message: ERROR_DATA.CARD_NOT_FOUND.message,
        });
      }
      return res.status(200).send();
    })
    .catch((error) => next(error));
});

cardsRouter.delete('/:cardId/likes', (req: Request, res: Response, next: NextFunction) => {
  const { cardId } = req.params;

  return Card.findByIdAndUpdate(
    cardId,
    // @ts-ignore
    { $pull: { likes: req.user._id } },
    { new: true },
  )
    .then((card) => {
      if (!card) {
        return next({
          code: ERROR_DATA.CARD_NOT_FOUND.code,
          message: ERROR_DATA.CARD_NOT_FOUND.message,
        });
      }
      return res.status(200).send();
    })
    .catch((error) => next(error));
});

export default cardsRouter;
