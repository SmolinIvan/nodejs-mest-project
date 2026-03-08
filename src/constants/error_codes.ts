type ErrorCode = {
  code: number;
  message: string;
};

type ErrorKeys =
  | 'INVALID_DATA'
  | 'USER_NOT_FOUND'
  | 'CARD_NOT_FOUND'
  | 'COMMON_ERROR'
  | 'INVALID_ID'
  | 'ROUTE_NOT_FOUND';

type ErrorDataType = Record<ErrorKeys, ErrorCode>;

const ERROR:ErrorDataType = {
  INVALID_DATA: {
    code: 400,
    message: 'Переданы некорректные данные',
  },
  INVALID_ID: {
    code: 400,
    message: 'Передан неверный id',
  },
  USER_NOT_FOUND: {
    code: 404,
    message: 'Запрашиваемый пользователь не найден',
  },
  CARD_NOT_FOUND: {
    code: 404,
    message: 'Запрашиваемая карточка не найдена',
  },
  ROUTE_NOT_FOUND: {
    code: 404,
    message: 'Маршрут не найден',
  },
  COMMON_ERROR: {
    code: 500,
    message: 'Ошибка сервера',
  },
};

export default ERROR;
