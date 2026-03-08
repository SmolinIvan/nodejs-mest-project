import {
  Router, Request, Response, NextFunction,
} from 'express';
import ERROR_DATA from '../constants/error_codes';
import User from '../models/user';

const usersRouter = Router();

usersRouter.get('/', (req: Request, res: Response, next: NextFunction) => User.find({})
  .then((users) => res.status(200).send({ users }))
  .catch((error) => next(error)));

usersRouter.get('/:userId', (req: Request, res: Response, next: NextFunction) => {
  const { userId } = req.params;

  return User.findById(userId)
    .then((user) => {
      if (!user) {
        return next({
          code: ERROR_DATA.USER_NOT_FOUND.code,
          message: ERROR_DATA.USER_NOT_FOUND.message,
        });
      }
      return res.status(200).send({ user });
    })
    .catch((error) => next(error));
});

usersRouter.post('/', (req: Request, res: Response, next: NextFunction) => {
  const { name, about, avatar } = req.body;
  if (!name || !about || !avatar) {
    return next({
      code: ERROR_DATA.INVALID_DATA.code,
      message: ERROR_DATA.INVALID_DATA.message,
    });
  }
  return User.create({ name, about, avatar })
    .then((user) => res.status(201).send({ user }))
    .catch((error) => next(error));
});

usersRouter.patch('/me', (req: Request, res: Response, next: NextFunction) => {
  const { _id, name, about } = req.body;
  if (!name && !about) {
    return next({
      code: ERROR_DATA.INVALID_DATA.code,
      message: ERROR_DATA.INVALID_DATA.message,
    });
  }
  return User.updateOne(_id, { name, about })
    .then(() => res.status(200).send())
    .catch((error) => next(error));
});

usersRouter.patch('/me/avatar', (req: Request, res: Response, next: NextFunction) => {
  const { _id, avatar } = req.body;
  if (!avatar) {
    return next({
      code: ERROR_DATA.INVALID_DATA.code,
      message: ERROR_DATA.INVALID_DATA.message,
    });
  }
  return User.updateOne(_id, { avatar })
    .then(() => res.status(200).send())
    .catch((error) => next(error));
});

export default usersRouter;
