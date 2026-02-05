'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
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
import { Loader2, ArrowLeft } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useAppContext } from '@/lib/app-provider';

const indianStates = [
  "आंध्र प्रदेश", "अरुणाचल प्रदेश", "असम", "बिहार", "छत्तीसगढ़", "गोवा", "गुजरात",
  "हरियाणा", "हिमाचल प्रदेश", "झारखंड", "कर्नाटक", "केरल", "मध्य प्रदेश",
  "महाराष्ट्र", "मणिपुर", "मेघालय", "मिजोरम", "नागालैंड", "ओडिशा", "पंजाब",
  "राजस्थान", "सिक्किम", "तमिलनाडु", "तेलंगाना", "त्रिपुरा", "उत्तर प्रदेश",
  "उत्तराखंड", "पश्चिम बंगाल", "अंडमान और निकोबार द्वीप समूह", "चंडीगढ़",
  "दादरा और नगर हवेली और दमन और दीव", "दिल्ली", "जम्मू और कश्मीर", "लद्दाख",
  "लक्षद्वीप", "पुडुचेरी"
];


export default function MobileAuthPage() {
    const { login } = useAppContext();
    const router = useRouter();
    const searchParams = useSearchParams();
    const [step, setStep] = useState<'details' | 'otp'>('details');
    const [name, setName] = useState('');
    const [state, setState] = useState('');
    const [mobile, setMobile] = useState('');
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const { toast } = useToast();

    const handleSendOtp = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !state || !mobile) {
            toast({
                variant: "destructive",
                title: "अधूरी जानकारी",
                description: "कृपया अपना नाम, राज्य और मोबाइल नंबर भरें।",
            });
            return;
        }
        if (!/^[6-9]\d{9}$/.test(mobile)) {
             toast({
                variant: "destructive",
                title: "गलत मोबाइल नंबर",
                description: "कृपया एक मान्य 10-अंकीय भारतीय मोबाइल नंबर दर्ज करें।",
            });
            return;
        }

        setLoading(true);
        // Simulate OTP sending
        setTimeout(() => {
            setLoading(false);
            setStep('otp');
            toast({
                title: "OTP भेजा गया!",
                description: `हमने आपके मोबाइल नंबर ${mobile} पर एक OTP (123456) भेजा है।`,
            });
        }, 1500);
    };
    
    const handleVerifyOtp = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Simulate OTP verification
        setTimeout(() => {
            if (otp === '123456') { 
                toast({
                    title: "लॉग इन सफल!",
                    description: "कमांड सेंटर पर रीडायरेक्ट किया जा रहा है...",
                });
                login({ name, phone: mobile, state });
                const redirectUrl = searchParams.get('redirect') || '/dashboard';
                router.push(redirectUrl);
            } else {
                toast({
                    variant: "destructive",
                    title: "गलत OTP",
                    description: "दर्ज किया गया OTP गलत है। कृपया पुनः प्रयास करें।",
                });
                setLoading(false);
            }
        }, 1000);
    };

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
        <CardContent className="space-y-6">

            {step === 'details' && (
                <form onSubmit={handleSendOtp} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">आपका नाम</Label>
                        <Input
                            id="name"
                            placeholder="जैसे, राजू कुमार"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="state">आपका राज्य</Label>
                        <Select onValueChange={setState} value={state}>
                            <SelectTrigger>
                                <SelectValue placeholder="अपना राज्य चुनें" />
                            </SelectTrigger>
                            <SelectContent>
                                {indianStates.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="mobile">मोबाइल नंबर</Label>
                        <div className="flex items-center">
                            <span className="h-10 flex items-center justify-center rounded-l-md border border-r-0 border-input bg-muted px-3 text-sm">
                                +91
                            </span>
                            <Input
                                id="mobile"
                                type="tel"
                                placeholder="9876543210"
                                required
                                value={mobile}
                                onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                className="rounded-l-none"
                            />
                        </div>
                    </div>
                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                        {loading ? 'कृपया प्रतीक्षा करें...' : 'OTP भेजें'}
                    </Button>
                </form>
            )}

            {step === 'otp' && (
                 <form onSubmit={handleVerifyOtp} className="space-y-4">
                    <div className="text-center text-sm text-muted-foreground">
                        <p>हमने <span className="font-bold text-foreground">+91 {mobile}</span> पर एक OTP भेजा है।</p>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="otp">OTP दर्ज करें</Label>
                        <Input
                            id="otp"
                            type="tel"
                            placeholder="6-अंकीय OTP"
                            maxLength={6}
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            required
                        />
                    </div>
                    
                     <Button type="submit" className="w-full" disabled={loading || otp.length < 6}>
                        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                        {loading ? 'वेरीफाई हो रहा है...' : 'वेरीफाई करें और लॉग इन करें'}
                    </Button>

                    <Button variant="link" className="w-full" onClick={() => {
                        setStep('details');
                        setOtp('');
                    }}
                    disabled={loading}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        मोबाइल नंबर बदलें
                    </Button>
                </form>
            )}

        </CardContent>
      </Card>
    </main>
  );
}
