'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import AuthLayout from '@/components/common/AuthLayout';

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
    <AuthLayout activeStep={1}>
        <div className="w-full max-w-sm mx-auto">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-foreground">
                    पासवर्ड भूल गए?
                </h1>
                <p className="text-muted-foreground mt-2">
                   चिंता न करें। अपना ईमेल दर्ज करें और हम आपको एक रीसेट लिंक भेजेंगे।
                </p>
            </div>
            <form onSubmit={handleResetPassword} className="space-y-4 mt-8">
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
        </div>
    </AuthLayout>
  );
}
