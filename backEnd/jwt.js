// backEnd/jwt.js
import jwt from 'jsonwebtoken';

export const jwtAutMiddleware = (req, res, next) => {
  const authorization = req.headers.authorization;
  if (!authorization) return res.status(401).json({ error: 'Token not found' });

  const token = authorization.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    console.error('JWT error:', error?.message || error);
    res.status(401).json({ error: 'Invalid Token' });
  }
};

export const generateToken = (userData) =>
  jwt.sign(userData, process.env.JWT_SECRET, { expiresIn: 30000 }); // keep your original expiry

export default {
  jwtAutMiddleware,
  generateToken,
};
