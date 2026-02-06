'use client';

import { useState, useEffect } from 'react';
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
import { useAuth } from '@/firebase';
import { RecaptchaVerifier, signInWithPhoneNumber, type ConfirmationResult, signInAnonymously } from 'firebase/auth';
import { doc, getDoc, getFirestore } from 'firebase/firestore';

const indianStates = [
  "आंध्र प्रदेश", "अरुणाचल प्रदेश", "असम", "बिहार", "छत्तीसगढ़", "गोवा", "गुजरात",
  "हरियाणा", "हिमाचल प्रदेश", "झारखंड", "कर्नाटक", "केरल", "मध्य प्रदेश",
  "महाराष्ट्र", "मणिपुर", "मेघालय", "मिजोरम", "नागालैंड", "ओडिशा", "पंजाब",
  "राजस्थान", "सिक्किम", "तमिलनाडु", "तेलंगाना", "त्रिपुरा", "उत्तर प्रदेश",
  "उत्तराखंड", "पश्चिम बंगाल", "अंडमान और निकोबार द्वीप समूह", "चंडीगढ़",
  "दादरा और नगर हवेली और दमन और दीव", "दिल्ली", "जम्मू और कश्मीर", "लद्दाख",
  "लक्षद्वीप", "पुडुचेरी"
];

declare global {
    interface Window {
        recaptchaVerifier?: RecaptchaVerifier;
        confirmationResult?: ConfirmationResult;
    }
}


export default function MobileAuthPage() {
    const { createUserProfile, isAuthLoading: isAppContextLoading, currentUser } = useAppContext();
    const router = useRouter();
    const searchParams = useSearchParams();
    const auth = useAuth();
    const [step, setStep] = useState<'details' | 'otp'>('details');
    const [name, setName] = useState('');
    const [state, setState] = useState('');
    const [mobile, setMobile] = useState('');
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        if (!isAppContextLoading && currentUser) {
            const redirectUrl = searchParams.get('redirect') || '/dashboard';
            router.push(redirectUrl);
        }
    }, [currentUser, isAppContextLoading, router, searchParams]);

    useEffect(() => {
        if (!isAppContextLoading && auth && step === 'details' && !window.recaptchaVerifier) {
            window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
                'size': 'invisible',
                'callback': () => {
                    // reCAPTCHA solved, allow signInWithPhoneNumber.
                }
            });
            // Ensure the verifier is rendered.
            window.recaptchaVerifier.render();
        }
    }, [step, auth, isAppContextLoading]);

    const handleSendOtp = async (e: React.FormEvent) => {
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
        try {
            const phoneNumber = `+91${mobile}`;
            const appVerifier = window.recaptchaVerifier!;
            const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
            window.confirmationResult = confirmationResult;
            setStep('otp');
            toast({
                title: "OTP भेजा गया!",
                description: `हमने आपके मोबाइल नंबर ${mobile} पर एक OTP भेजा है।`,
            });
        } catch (error) {
            console.error("OTP भेजने में त्रुटि:", error);
            toast({
                variant: 'destructive',
                title: 'OTP भेजने में त्रुटि',
                description: 'कृपया बाद में पुनः प्रयास करें या अपना मोबाइल नंबर जांचें।',
            });
             // Reset reCAPTCHA
            if (window.recaptchaVerifier) {
                window.recaptchaVerifier.render().then((widgetId) => {
                    // @ts-ignore
                    if (typeof grecaptcha !== 'undefined' && grecaptcha.reset) {
                        grecaptcha.reset(widgetId);
                    }
                });
            }
        } finally {
            setLoading(false);
        }
    };
    
    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const confirmationResult = window.confirmationResult;
            if (!confirmationResult) {
                throw new Error("पहले OTP भेजें।");
            }
            const result = await confirmationResult.confirm(otp);
            const user = result.user;

            await createUserProfile(user.uid, { name, state, phone: user.phoneNumber! });
            
            toast({
                title: "लॉग इन सफल!",
                description: "कमांड सेंटर पर रीडायरेक्ट किया जा रहा है...",
            });
            
            const redirectUrl = searchParams.get('redirect') || '/dashboard';
            router.push(redirectUrl);

        } catch (error) {
            console.error("OTP वेरीफाई करने में त्रुटि:", error);
            toast({
                variant: "destructive",
                title: "गलत OTP",
                description: "दर्ज किया गया OTP गलत है। कृपया पुनः प्रयास करें।",
            });
            setLoading(false);
        }
    };

    const handleGuestLogin = async () => {
        setLoading(true);
        try {
            const { user } = await signInAnonymously(auth);

            // This is a bit of a hack since we don't have db here directly from the provider setup in page.tsx
            const db = getFirestore(auth.app);
            const userRef = doc(db, "users", user.uid);
            const userProfileSnap = await getDoc(userRef);

            if (!userProfileSnap.exists()) {
                await createUserProfile(user.uid, { name: 'अतिथि उपयोगकर्ता', state: 'दिल्ली', phone: 'N/A' });
            }
            
            toast({
                title: "अतिथि के रूप में लॉग इन!",
                description: "कमांड सेंटर पर रीडायरेक्ट किया जा रहा है...",
            });
            
            const redirectUrl = searchParams.get('redirect') || '/dashboard';
            router.push(redirectUrl);

        } catch (error) {
            console.error("अतिथि लॉगिन में त्रुटि:", error);
            toast({
                variant: "destructive",
                title: "अतिथि लॉगिन में त्रुटि",
                description: "यह सुविधा सक्षम नहीं हो सकती है। कृपया Firebase कंसोल में Anonymous Auth सक्षम करें।",
            });
        } finally {
            setLoading(false);
        }
    };

  if (isAppContextLoading || currentUser) {
      return (
          <div className="flex min-h-screen items-center justify-center">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
          </div>
      );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 bg-background">
      <div id="recaptcha-container"></div>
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
      
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 right-4">
            <Button variant="outline" onClick={handleGuestLogin} disabled={loading}>
                 {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                अतिथि के रूप में प्रवेश करें
            </Button>
        </div>
      )}
    </main>
  );
}
