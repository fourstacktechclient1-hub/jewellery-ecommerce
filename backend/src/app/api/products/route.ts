import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyAdmin, unauthorized } from '@/lib/auth';
import { staticProducts } from '@/lib/staticData';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const categoryId = searchParams.get('categoryId');
    const search = searchParams.get('search');

    try {
      const where: any = {};
      if (categoryId) {
        where.categoryId = categoryId;
      }
      if (search) {
        where.OR = [
          { name: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } }
        ];
      }

      const dbProducts = await prisma.product.findMany({ where });
      if (dbProducts && dbProducts.length > 0) {
        return NextResponse.json(dbProducts);
      }
    } catch (dbError) {
      console.warn('Prisma DB query failed, using static products fallback:', dbError);
    }

    let products = staticProducts;

    if (categoryId) {
      products = products.filter(p => p.categoryId.toLowerCase() === categoryId.toLowerCase());
    }

    if (search) {
      const searchLower = search.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(searchLower) || 
        p.description.toLowerCase().includes(searchLower)
      );
    }

    return NextResponse.json(products);
  } catch (error) {
    console.error('Fetch products error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = verifyAdmin(req);
    if (!admin) return unauthorized();

    const body = await req.json();
    const { name, description, price, discountPrice, stock, images, categoryId } = body;

    if (!name || !description || price === undefined || !categoryId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price,
        discountPrice,
        stock: stock || 0,
        images: images || [],
        categoryId,
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error('Create product error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
