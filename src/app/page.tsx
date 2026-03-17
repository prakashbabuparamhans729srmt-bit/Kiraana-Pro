'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import AppLogo from '@/components/common/AppLogo';
import { Smartphone, Mail, Loader2, User } from 'lucide-react';
import { GoogleIcon } from '@/components/icons/GoogleIcon';
import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAppContext } from '@/lib/app-provider';
import AuthLayout from '@/components/common/AuthLayout';
import { useToast } from '@/hooks/use-toast';


export default function WelcomePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { currentUser, isAuthLoading, signInAnonymously } = useAppContext();
  const { toast } = useToast();

  useEffect(() => {
    if (!isAuthLoading && currentUser) {
      const redirectUrl = searchParams.get('redirect') || '/dashboard';
      router.push(redirectUrl);
    }
  }, [currentUser, isAuthLoading, router, searchParams]);
  
  const handleGuestSignIn = async () => {
    try {
      await signInAnonymously();
      toast({
        title: 'अतिथि मोड में लॉग इन!',
        description: 'आपको कमांड सेंटर पर रीडायरेक्ट किया जा रहा है...',
      });
      router.push('/dashboard');
    } catch (error) {
       toast({
        variant: 'destructive',
        title: 'अतिथि लॉगिन में त्रुटि',
        description: 'लॉगिन करने में एक समस्या हुई। कृपया पुनः प्रयास करें।',
      });
      console.error("Anonymous sign in error", error);
    }
  };


  if (isAuthLoading || currentUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <AuthLayout>
        <div className="w-full max-w-sm mx-auto">
          <div className="mx-auto mb-6 w-fit">
            <AppLogo />
          </div>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground">
                Kiraana Pro में आपका स्वागत है
            </h1>
            <p className="text-muted-foreground mt-2">
                शुरू करने के लिए कृपया लॉग इन या साइन अप करें।
            </p>
          </div>
        
          <div className="space-y-4 mt-8">
            <Button asChild className="w-full" size="lg">
                <Link href="/google-auth/login">
                    <GoogleIcon className="mr-2 h-5 w-5" />
                    गूगल से जारी रखें
                </Link>
            </Button>
            <Button asChild className="w-full" size="lg" variant="outline">
                <Link href="/phone-auth">
                    <Smartphone className="mr-2 h-5 w-5" />
                    मोबाइल नंबर से जारी रखें
                </Link>
            </Button>
            <Button asChild className="w-full" size="lg" variant="secondary">
                <Link href="/google-auth/login">
                    <Mail className="mr-2 h-5 w-5" />
                    ईमेल से जारी रखें
                </Link>
            </Button>
            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">
                    या
                    </span>
                </div>
            </div>
            <Button onClick={handleGuestSignIn} className="w-full" size="lg" variant="ghost">
                <User className="mr-2 h-5 w-5" />
                अतिथि के रूप में जारी रखें
            </Button>
          </div>
        </div>
    </AuthLayout>
  );
}
