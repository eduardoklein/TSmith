import { Response } from 'express';
import bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import UserModel from '../database/models/user.model';

const secret = process.env.JWT_SECRET ?? 'secret';

const login = async (username: string, password: string, _res: Response): Promise<string> => {
  const user = await UserModel.findOne({ where: { username } });
  if (!user) {
    throw new Error('Username or password invalid');
  }
  const passwordValidate = await bcrypt.compare(password, user.dataValues.password);
  if (!passwordValidate) {
    throw new Error('Username or password invalid');
  }
  const token = jwt.sign({ 
    sub: user.dataValues.id, 
    email: user.dataValues.username,
    role: 'user',
  }, secret, {
    expiresIn: '1h',
  });
  console.log(token);
  return token;
};

export default {
  login,
};