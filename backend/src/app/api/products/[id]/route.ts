import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyAdmin, unauthorized } from '@/lib/auth';
import { staticProducts } from '@/lib/staticData';

export async function GET(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    
    try {
      const dbProduct = await prisma.product.findUnique({
        where: { id },
      });
      if (dbProduct) {
        return NextResponse.json(dbProduct);
      }
    } catch (dbError) {
      console.warn('Prisma DB query failed for single product:', dbError);
    }

    const product = staticProducts.find(p => p.id === id);

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error('Fetch product error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const admin = verifyAdmin(req);
    if (!admin) return unauthorized();

    const { id } = await context.params;
    const body = await req.json();
    const { name, description, price, discountPrice, stock, images, categoryId } = body;

    const product = await prisma.product.update({
      where: { id },
      data: {
        name,
        description,
        price,
        discountPrice,
        stock,
        images,
        categoryId,
      },
    });

    return NextResponse.json(product);
  } catch (error) {
    console.error('Update product error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const admin = verifyAdmin(req);
    if (!admin) return unauthorized();

    const { id } = await context.params;
    await prisma.product.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Delete product error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
