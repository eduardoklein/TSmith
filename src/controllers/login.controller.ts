import { Response, Request } from 'express';
import loginService from '../services/login.service';

const login = async (req: Request, res: Response) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: '"username" and "password" are required' });
  }
  try {
    const token = await loginService.login(username, password, res);
    return res.status(200).json({ token });
  } catch (err: unknown) {
    const { message } = err as Error;
    return res.status(401).json({ message });
  }
};

export default {
  login,
};