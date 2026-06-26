import { NextResponse } from 'next/server';
import { getCurrentUserId } from '@/lib/cookies';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  const userId = getCurrentUserId();
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await request.json();
  const { recipientId, amount, description, paidBySender } = body;

  const numericAmount = Number(amount);
  if (!recipientId || !amount || isNaN(numericAmount) || numericAmount <= 0 || !description || typeof paidBySender !== 'boolean') {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }

  const recipient = await prisma.user.findUnique({ where: { id: recipientId } });
  if (!recipient) {
    return NextResponse.json({ error: 'Recipient not found' }, { status: 404 });
  }

  const transaction = await prisma.transaction.create({
    data: {
      senderId: userId,
      recipientId,
      amount: numericAmount,
      description,
      paidBySender,
      confirmed: false,
    },
  });

  return NextResponse.json({ ok: true, transaction });
}
