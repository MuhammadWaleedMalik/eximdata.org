import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import User from '@/models/User';
import jwt from 'jsonwebtoken';

const verifyAdmin = (req: NextRequest) => {
  const token = req.cookies.get('token')?.value;
  if (!token) return false;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret') as any;
    return decoded.role === 'admin';
  } catch (error) {
    return false;
  }
};

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!verifyAdmin(req)) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
  }

  try {
    const { id } = await params;
    const { packageStatus } = await req.json();

    if (!['active', 'seized'].includes(packageStatus)) {
      return NextResponse.json({ message: 'Invalid package status' }, { status: 400 });
    }

    await connectToDatabase();
    const user = await User.findById(id);
    if (!user) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    user.packageStatus = packageStatus;
    await user.save();

    return NextResponse.json({ message: `Package status updated to ${packageStatus}` }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
