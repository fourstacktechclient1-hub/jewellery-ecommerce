import jwt from 'jsonwebtoken';
import { NextRequest, NextResponse } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key';

export interface DecodedToken {
  id: string;
  role: string;
  iat: number;
  exp: number;
}

export function generateToken(id: string, role: string) {
  return jwt.sign({ id, role }, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return null;
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET) as DecodedToken;
    return decoded;
  } catch (error) {
    return null;
  }
}

export function verifyAdmin(req: NextRequest) {
  const decoded = verifyToken(req);
  if (!decoded || decoded.role !== 'ADMIN') {
    return null;
  }
  return decoded;
}

// Helper to return unauthorized response
export function unauthorized() {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}

// Helper to return forbidden response
export function forbidden() {
  return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
}
