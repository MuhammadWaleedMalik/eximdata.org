'use client';

import { Suspense, useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

export default function CheckoutPage() {
  return (
    <Suspense fallback={<p>Loading checkout…</p>}>
      <CheckoutForm />
    </Suspense>
  );
}

function CheckoutForm() {
  const searchParams = useSearchParams();
  const plan = searchParams.get('plan') || 'basic';
  const router = useRouter();
  const { user, loading } = useAuth();

  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    nameOnCard: ''
  });

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardDetails({ ...cardDetails, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ package: plan, cardDetails }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message);
        router.push('/');
      } else {
        toast.error(data.message || 'Checkout failed');
      }
    } catch (error) {
      toast.error('An error occurred during checkout');
    }
  };

  if (loading || !user) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center text-slate-800 mb-2">Checkout</h2>
        <p className="text-center text-gray-600 mb-8">You are purchasing the <span className="font-bold text-[#1a5f7a] uppercase">{plan}</span> package.</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name on Card</label>
            <input 
              type="text" 
              name="nameOnCard"
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1a5f7a] outline-none text-black"
              onChange={handleChange}
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Card Number (Dummy)</label>
            <input 
              type="text" 
              name="cardNumber"
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1a5f7a] outline-none text-black"
              onChange={handleChange}
              placeholder="1234 5678 9101 1121"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Expiry</label>
              <input 
                type="text" 
                name="expiry"
                required
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1a5f7a] outline-none text-black"
                onChange={handleChange}
                placeholder="MM/YY"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
              <input 
                type="text" 
                name="cvv"
                required
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1a5f7a] outline-none text-black"
                onChange={handleChange}
                placeholder="123"
              />
            </div>
          </div>
          <button 
            type="submit"
            className="w-full bg-[#1a5f7a] text-white py-3 rounded-lg font-bold hover:bg-[#13495d] transition-colors shadow-lg"
          >
            Complete Purchase
          </button>
        </form>
      </div>
    </div>
  );
}
