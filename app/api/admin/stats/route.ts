import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

interface Subscription {
  plan: string;
  status: string;
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const [totalUsers, activeSubscriptions, allSubscriptions] = await Promise.all([
      prisma.user.count(),
      prisma.subscription.count({ where: { status: 'ACTIVE' } }),
      prisma.subscription.findMany({ where: { status: 'ACTIVE' } }),
    ]);

    // Calculate revenue (simplified - in production, you'd integrate with Stripe)
    const totalRevenue = allSubscriptions.reduce((sum: number, sub: Subscription) => {
      const prices: Record<string, number> = { basic: 9, premium: 29, business: 79 };
      return sum + (prices[sub.plan] || 0);
    }, 0);

    // Calculate plan distribution
    const planDistribution = allSubscriptions.reduce((acc: Record<string, number>, sub: Subscription) => {
      acc[sub.plan] = (acc[sub.plan] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return NextResponse.json({
      totalUsers,
      activeSubscriptions,
      totalRevenue,
      growth: 15, // Mock data - in production, calculate from historical data
      planDistribution,
    });
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
