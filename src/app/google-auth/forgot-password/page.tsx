'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLogo from '@/components/common/AppLogo';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ForgotPasswordPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      toast({
        title: 'पासवर्ड रीसेट लिंक भेजा गया',
        description: `यदि ${email} से कोई अकाउंट जुड़ा है, तो आपको एक रीसेट लिंक प्राप्त होगा।`,
      });
      setEmail('');
    }, 1500);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 bg-background">
      <Card className="w-full max-w-sm mx-auto shadow-2xl">
        <CardHeader className="text-center">
           <div className="mx-auto mb-4">
            <AppLogo />
          </div>
          <CardTitle className="text-2xl font-headline text-primary">
            पासवर्ड भूल गए?
          </CardTitle>
          <CardDescription>
            चिंता न करें। अपना ईमेल दर्ज करें और हम आपको एक रीसेट लिंक भेजेंगे।
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleResetPassword} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">ईमेल</Label>
              <Input
                id="email"
                type="email"
                placeholder="आपका@email.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              रीसेट लिंक भेजें
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            <Link href="/google-auth/login" className="underline">
              लॉगिन पर वापस जाएं
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
