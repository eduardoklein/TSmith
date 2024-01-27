import { RequestHandler } from 'express';
import * as jwt from 'jsonwebtoken';

const secret = process.env.JWT_SECRET ?? 'secret';

function extractToken(bearerToken: string): string {
  return bearerToken.split(' ')[1];
}

const authentication: RequestHandler = async (req, res, next) => {
  const bearerToken = req.header('Authorization');
  if (!bearerToken) {
    return res.status(401).json({ message: 'Token not found' });
  }
  const token = extractToken(bearerToken);
  try {
    jwt.verify(token, secret);
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

export default {
  authentication,
};