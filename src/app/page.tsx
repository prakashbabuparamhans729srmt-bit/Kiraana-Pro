'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import AppLogo from '@/components/common/AppLogo';
import { MapPin, Loader2, PenSquare, Users } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function OnboardingPage() {
  const [detectedLocation, setDetectedLocation] = useState('मुंबई, महाराष्ट्र');
  const [isDetecting, setIsDetecting] = useState(false);
  const [manualLocation, setManualLocation] = useState('');

  const handleDetectLocation = () => {
    setIsDetecting(true);
    setDetectedLocation('पता लगाया जा रहा है...');

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // In a real app, you'd use position.coords.latitude and position.coords.longitude
          // with a reverse geocoding API to get the city and state.
          // For this prototype, we'll just simulate a successful detection.
          setTimeout(() => {
            setDetectedLocation('दिल्ली, भारत');
            setManualLocation(''); // Clear manual input on success
            setIsDetecting(false);
          }, 1500); // Simulate network delay
        },
        (error) => {
          console.error('Geolocation error:', error);
          let errorMessage = 'लोकेशन पता नहीं चल सका।';
          if (error.code === error.PERMISSION_DENIED) {
            errorMessage = 'आपने लोकेशन की अनुमति नहीं दी।';
          }
          setDetectedLocation(errorMessage);
          setIsDetecting(false);
        }
      );
    } else {
      setDetectedLocation('यह ब्राउज़र लोकेशन सपोर्ट नहीं करता।');
      setIsDetecting(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 bg-background">
      <Card className="w-full max-w-md mx-auto shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            <AppLogo />
          </div>
          <CardTitle className="text-3xl font-headline text-primary">
            Kiraana Pro
          </CardTitle>
          <CardDescription className="text-lg">
            "आपकी किराना दुकान का स्मार्ट ब्रेन"
          </CardDescription>
          <p className="text-sm text-amber-500 font-semibold pt-2">
            ⭐⭐⭐⭐⭐ 4.9/5 (50,000+ दुकानें)
          </p>
        </CardHeader>
        <CardContent className="space-y-6 pt-4">
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">
              🎯 आपकी दुकान का प्रकार:
            </h3>
            <RadioGroup defaultValue="medium" className="gap-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="small" id="small" />
                <Label htmlFor="small">छोटी किराना (300 sq ft)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="medium" id="medium" />
                <Label htmlFor="medium">मीडियम किराना (500 sq ft)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="super" id="super" />
                <Label htmlFor="super">सुपर किराना (1000+ sq ft)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="minimart" id="minimart" />
                <Label htmlFor="minimart">मिनी मार्ट</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="delivery" id="delivery" />
                <Label htmlFor="delivery">होम डिलीवरी स्पेशलिस्ट</Label>
              </div>
            </RadioGroup>
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Users className="h-5 w-5" /> आपके मुख्य ग्राहक:
            </h3>
            <RadioGroup defaultValue="mixed" className="gap-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="families" id="families" />
                <Label htmlFor="families">परिवार और स्थानीय निवासी</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="students" id="students" />
                <Label htmlFor="students">ऑफिस जाने वाले और छात्र</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="mixed" id="mixed" />
                <Label htmlFor="mixed">मिશ્રित (सभी प्रकार के)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="delivery_focused" id="delivery_focused" />
                <Label htmlFor="delivery_focused">मुख्य रूप से ऑनलाइन/डिलीवरी</Label>
              </div>
            </RadioGroup>
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">📍 आपका लोकेशन:</h3>
            <Button
              variant="outline"
              className="w-full justify-start text-left h-auto"
              onClick={handleDetectLocation}
              disabled={isDetecting || manualLocation !== ''}
            >
              {isDetecting ? (
                <Loader2 className="mr-4 h-5 w-5 animate-spin text-primary" />
              ) : (
                <MapPin className="mr-4 h-5 w-5 text-primary" />
              )}
              <div>
                <p className="font-semibold">🗺️ ऑटो-डिटेक्ट</p>
                <p className="text-muted-foreground">{detectedLocation}</p>
              </div>
            </Button>
            
            <div className="relative flex items-center">
              <div className="flex-grow border-t border-border"></div>
              <span className="flex-shrink mx-4 text-xs text-muted-foreground">या</span>
              <div className="flex-grow border-t border-border"></div>
            </div>

            <div className="relative">
              <PenSquare className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                type="text" 
                placeholder="मैन्युअल रूप से शहर दर्ज करें..." 
                className="pl-10"
                value={manualLocation}
                onChange={(e) => setManualLocation(e.target.value)}
                disabled={isDetecting}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild className="w-full">
              <Link href="/dashboard">अगला कदम</Link>
            </Button>
            <Button variant="ghost" asChild className="w-full">
               <Link href="/dashboard">स्किप</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
