'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Mail } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { GoogleIcon } from '@/components/icons/GoogleIcon';
import { useAppContext } from '@/lib/app-provider';
import AuthLayout from '@/components/common/AuthLayout';


export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const { signInWithGoogle, isAuthLoading, currentUser } = useAppContext();
  const [loading, setLoading] = useState<'google' | 'email' | null>(null);

  useEffect(() => {
    if (!isAuthLoading && currentUser) {
      const redirectUrl = searchParams.get('redirect') || '/dashboard';
      router.push(redirectUrl);
    }
  }, [currentUser, isAuthLoading, router, searchParams]);

  const handleGoogleSignIn = async () => {
    setLoading('google');
    try {
      await signInWithGoogle();
      toast({
        title: 'लॉग इन सफल!',
        description: 'आपको कमांड सेंटर पर रीडायरेक्ट किया जा रहा है...',
      });
      router.push('/dashboard');
    } catch (error) {
      console.error('Google sign in error', error);
      toast({
        variant: 'destructive',
        title: 'Google साइन-इन में त्रुटि',
        description: 'साइन-इन करने में एक समस्या हुई। कृपया पुनः प्रयास करें।',
      });
    } finally {
      setLoading(null);
    }
  };

  const handleEmailSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading('email');
    // Simulate email sign-in
    setTimeout(() => {
       toast({
        variant: 'destructive',
        title: 'ईमेल साइन-इन अभी उपलब्ध नहीं है',
        description: 'कृपया गूगल या मोबाइल से साइन-इन करें।',
      });
      setLoading(null);
    }, 1000);
  }

  if (isAuthLoading || currentUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <AuthLayout activeStep={1}>
      <div className="w-full max-w-sm mx-auto">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground">
                Kiraana Pro में लॉग इन करें
            </h1>
            <p className="text-muted-foreground mt-2">
                जारी रखने के लिए अपना अकाउंट एक्सेस करें।
            </p>
          </div>
        
          <div className="space-y-4 mt-8">
            <Button
                variant="outline"
                className="w-full"
                size="lg"
                onClick={handleGoogleSignIn}
                disabled={!!loading || isAuthLoading}
            >
                {loading === 'google' ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                <GoogleIcon className="mr-2 h-5 w-5" />
                )}
                गूगल से लॉग इन करें
            </Button>
            
            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">
                    या ईमेल से लॉग इन करें
                    </span>
                </div>
            </div>

            <form onSubmit={handleEmailSignIn} className="space-y-4">
                <div className="space-y-2">
                <Label htmlFor="email">ईमेल</Label>
                <Input id="email" type="email" placeholder="आपका@email.com" required />
                </div>
                <div className="space-y-2">
                    <div className="flex items-center">
                        <Label htmlFor="password">पासवर्ड</Label>
                        <Link href="/google-auth/forgot-password" className="ml-auto inline-block text-sm underline">
                            पासवर्ड भूल गए?
                        </Link>
                    </div>
                <Input id="password" type="password" required />
                </div>
                <Button type="submit" className="w-full" disabled={!!loading || isAuthLoading}>
                    {loading === 'email' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Mail className="mr-2 h-4 w-4"/> }
                ईमेल से लॉग इन करें
                </Button>
            </form>

            <div className="mt-4 text-center text-sm">
                अकाउंट नहीं है?{' '}
                <Link href="/google-auth/signup" className="underline">
                साइन अप करें
                </Link>
            </div>
            <div className="mt-2 text-center text-sm">
                <Link href="/" className="underline">
                &larr; वापस जाएं
                </Link>
            </div>
          </div>
      </div>
    </AuthLayout>
  );
}
