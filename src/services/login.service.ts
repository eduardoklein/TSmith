import { Response } from "express";
import UserModel from "../database/models/user.model";
import bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';

const secret = process.env.JWT_SECRET ?? 'secret';

const login = async (username: string, password: string, _res: Response) => {
    const user = await UserModel.findOne({ where: { username } });
    if(!user) {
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
}