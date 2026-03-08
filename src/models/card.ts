import mongoose, { Schema, Types } from 'mongoose';

export interface ICard {
  name: string;
  link: string;
  owner: Types.ObjectId;
  likes: Types.ObjectId[];
  createdAt: Date;
}

const cardSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Имя пользователя обязательно'],
    minlength: [2, 'Имя должно содержать минимум 2 символа'],
    maxlength: [30, 'Имя не может превышать 30 символов'],
    trim: true,
  },
  link: {
    type: String,
    required: [true, 'Информация о пользователе обязательна'],
    validate: {
      validator(link:string) {
        return /^https?:\/\/.+/i.test(link);
      },
      message: 'Картинка должна быть валидной URL-ссылкой',
    },
    trim: true,
  },
  owner: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Владелец карточки обязателен'],
  },
  likes: {
    type: [Schema.Types.ObjectId],
    ref: 'User', // Ссылки на пользователей, которые лайкнули
    default: [], // По умолчанию — пустой массив
  },
  createdAt: {
    type: Date,
    default: Date.now, // По умолчанию — текущая дата
  },
}, {
  versionKey: false,
});

export default mongoose.model<ICard>('card', cardSchema);
