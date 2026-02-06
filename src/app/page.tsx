'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import AppLogo from '@/components/common/AppLogo';
import { Smartphone, Mail } from 'lucide-react';
import { GoogleIcon } from '@/components/icons/GoogleIcon';

export default function WelcomePage() {

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 bg-background">
      <Card className="w-full max-w-sm mx-auto shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            <AppLogo />
          </div>
          <CardTitle className="text-3xl font-headline text-primary">
            Kiraana Pro में आपका स्वागत है
          </CardTitle>
          <CardDescription>
            शुरू करने के लिए कृपया लॉग इन या साइन अप करें।
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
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
           <Button asChild className="w-full" size="lg" variant="secondary">
            <Link href="/google-auth/login">
                <Mail className="mr-2 h-5 w-5" />
                ईमेल से जारी रखें
            </Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
