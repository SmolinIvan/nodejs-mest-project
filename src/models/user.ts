import mongoose, { Schema } from 'mongoose';

export interface IUser {
  name: string;
  about: string;
  avatar: string;
}

const userSchema = new Schema<IUser>({
  name: {
    type: String,
    required: [true, 'Имя пользователя обязательно'],
    minlength: [2, 'Имя должно содержать минимум 2 символа'],
    maxlength: [30, 'Имя не может превышать 30 символов'],
    trim: true,
  },
  about: {
    type: String,
    required: [true, 'Информация о пользователе обязательна'],
    minlength: [2, 'Информация должна содержать минимум 2 символа'],
    maxlength: [200, 'Информация не может превышать 200 символов'],
    trim: true,
  },
  avatar: {
    type: String,
    required: [true, 'Ссылка на аватар обязательна'],
    trim: true,
    validate: {
      validator(link:string) {
        return /^https?:\/\/.+/i.test(link);
      },
      message: 'Аватар должен быть валидной URL-ссылкой',
    },
  },
}, {
  versionKey: false,
});

export default mongoose.model<IUser>('user', userSchema);
