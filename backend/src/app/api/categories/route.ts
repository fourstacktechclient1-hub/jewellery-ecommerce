import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyAdmin, unauthorized } from '@/lib/auth';
import { staticCategories } from '@/lib/staticData';

export async function GET(req: NextRequest) {
  try {
    try {
      const categories = await prisma.category.findMany();
      if (categories && categories.length > 0) {
        return NextResponse.json(categories);
      }
    } catch (dbError) {
      console.warn('Prisma DB query for categories failed, using static categories fallback:', dbError);
    }
    return NextResponse.json(staticCategories);
  } catch (error) {
    console.error('Fetch categories error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = verifyAdmin(req);
    if (!admin) return unauthorized();

    const body = await req.json();
    const { name } = body;

    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }

    const category = await prisma.category.create({
      data: { name },
    });

    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    console.error('Create category error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
