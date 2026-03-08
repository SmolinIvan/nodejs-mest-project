import express, {
  Express, NextFunction, Request, Response,
} from 'express';
import mongoose from 'mongoose';
import usersRouter from './controllers/users';
import cardsRouter from './controllers/cards';
import ERROR from './constants/error_codes';

const app: Express = express();
const PORT: number = 3000;

mongoose.connect('mongodb://localhost:27017/mestodb');

app.use(express.json());

app.use((req: Request, res: Response, next: NextFunction) => {
// @ts-ignore
  req.user = {
    _id: '69ac02ddc5fe7f73fe81b9d1',
  };

  next();
});

app.use('/users', usersRouter);
app.use('/cards', cardsRouter);

app.use((req: Request, res: Response) => {
  res.status(ERROR.ROUTE_NOT_FOUND.code).json({
    message: ERROR.ROUTE_NOT_FOUND.message,
  });
});

app.use((err: Error & { code?: number; message?: string },
  req: Request, res: Response, next: NextFunction) => {
  let { code, message } = ERROR.COMMON_ERROR;

  if (err.code && err.message) {
    code = err.code;
    message = err.message;
  } else if (err.name === 'CastError') {
    code = ERROR.INVALID_ID.code;
    message = ERROR.INVALID_ID.message;
  }

  res.status(code).json({
    message,
  });
});

app.listen(PORT, () => {
  console.log('Ссылка на сервер');
  console.log(`http://localhost:${PORT}`);
});
