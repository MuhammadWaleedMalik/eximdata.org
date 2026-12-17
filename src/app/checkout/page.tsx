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

  

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ package: plan }),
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
                <p role="note">Demo checkout. No payment will be charged.</p>
                <button 
            type="submit"
            className="w-full bg-[#1a5f7a] text-white py-3 rounded-lg font-bold hover:bg-[#13495d] transition-colors shadow-lg"
          >Confirm demo checkout</button>
              </form>
      </div>
    </div>
  );
}
