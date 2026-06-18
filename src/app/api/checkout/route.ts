import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import User from '@/models/User';
import jwt from 'jsonwebtoken';

const verifyUser = (req: NextRequest) => {
  const token = req.cookies.get('token')?.value;
  if (!token) return null;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret') as any;
    return decoded;
  } catch (error) {
    return null;
  }
};

export async function POST(req: NextRequest) {
  const decoded = verifyUser(req);
  if (!decoded || decoded.role === 'admin') {
    return NextResponse.json({ message: 'Unauthorized or Admin cannot purchase' }, { status: 403 });
  }

  try {
    const { package: selectedPackage, cardDetails } = await req.json();

    if (!['basic', 'standard', 'premium'].includes(selectedPackage)) {
      return NextResponse.json({ message: 'Invalid package' }, { status: 400 });
    }

    // Dummy card validation
    if (!cardDetails || !cardDetails.cardNumber || !cardDetails.cvv) {
      return NextResponse.json({ message: 'Invalid card details' }, { status: 400 });
    }

    await connectToDatabase();
    const user = await User.findById(decoded.id);
    if (!user) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    user.package = selectedPackage;
    user.packageStatus = 'active';
    await user.save();

    return NextResponse.json({ message: `Successfully purchased ${selectedPackage} package` }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
