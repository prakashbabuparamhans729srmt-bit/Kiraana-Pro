'use client';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { User, Camera, Settings, Globe, CreditCard, Lock, Smartphone, Sun, Moon, Laptop } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { useTheme } from "@/components/common/theme-provider";

export default function ProfilePage() {
  const userAvatar = PlaceHolderImages.find(img => img.id === 'sidebar-user-avatar');
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();
  
  const handleSave = () => {
    toast({
        title: "सेटिंग्स सेव की गई!",
        description: "आपकी जानकारी सफलतापूर्वक अपडेट हो गई है।",
    })
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-4 text-2xl">
            <div className="p-3 bg-primary/10 rounded-full flex items-center justify-center">
              <Settings className="w-7 h-7 text-primary" />
            </div>
            एडवांस्ड सेटिंग्स
          </CardTitle>
          <CardDescription>अपनी दुकान, इंटीग्रेशन और सुरक्षा को यहाँ मैनेज करें।</CardDescription>
        </CardHeader>
        <CardContent>
            <Tabs defaultValue="store" className="w-full">
              <TabsList className="grid w-full grid-cols-5 mb-6">
                <TabsTrigger value="store"><User className="mr-2"/>स्टोर</TabsTrigger>
                <TabsTrigger value="integrations"><Globe className="mr-2"/>इंटीग्रेशन</TabsTrigger>
                <TabsTrigger value="payment"><CreditCard className="mr-2"/>पेमेंट</TabsTrigger>
                <TabsTrigger value="app"><Smartphone className="mr-2"/>ऐप</TabsTrigger>
                <TabsTrigger value="security"><Lock className="mr-2"/>सुरक्षा</TabsTrigger>
              </TabsList>
              
              <TabsContent value="store" className="space-y-6">
                  <Card>
                    <CardHeader>
                        <CardTitle>स्टोर सेटिंग्स</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <Avatar className="h-24 w-24 border">
                                    <AvatarImage src={userAvatar?.imageUrl} alt="राजू जी" />
                                    <AvatarFallback>RJ</AvatarFallback>
                                </Avatar>
                                <Button size="icon" variant="outline" className="absolute bottom-0 right-0 rounded-full h-8 w-8 bg-background">
                                    <Camera className="h-4 w-4"/>
                                    <span className="sr-only">Change photo</span>
                                </Button>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="grid gap-2">
                            <Label htmlFor="name">पूरा नाम</Label>
                            <Input id="name" defaultValue="राजू जी" />
                            </div>
                            <div className="grid gap-2">
                            <Label htmlFor="store-name">दुकान का नाम</Label>
                            <Input id="store-name" defaultValue="राजेश सुपर मार्ट" />
                            </div>
                            <div className="grid gap-2">
                            <Label htmlFor="phone">फ़ोन नंबर</Label>
                            <Input id="phone" type="tel" defaultValue="+91 12345 67890" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="gst-number">GST नंबर</Label>
                                <Input id="gst-number" placeholder="जैसे, 27ABCDE1234F1Z5" />
                            </div>
                            <div className="grid gap-2">
                            <Label htmlFor="address">दुकान का पता</Label>
                            <Input id="address" defaultValue="123, मॉडल टाउन, दिल्ली" />
                            </div>
                             <div className="grid gap-2">
                            <Label htmlFor="timing">स्टोर टाइमिंग</Label>
                            <Input id="timing" defaultValue="8 AM - 10 PM" />
                            </div>
                             <div className="grid gap-2 md:col-span-2">
                            <Label htmlFor="tagline">स्टोर टैगलाइन</Label>
                            <Input id="tagline" defaultValue="सबसे ताज़ा, सबसे सस्ता" />
                            </div>
                        </div>
                    </CardContent>
                     <CardFooter>
                        <Button onClick={handleSave}>सेव करें</Button>
                    </CardFooter>
                  </Card>
              </TabsContent>

              <TabsContent value="integrations">
                <Card>
                    <CardHeader>
                        <CardTitle>मार्केटप्लेस इंटीग्रेशन</CardTitle>
                    </CardHeader>
                     <CardContent className="space-y-4">
                        <p>जल्द ही यह सुविधा उपलब्ध होगी।</p>
                    </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="payment">
                 <Card>
                    <CardHeader>
                        <CardTitle>पेमेंट गेटवे</CardTitle>
                    </CardHeader>
                     <CardContent className="space-y-4">
                        <p>जल्द ही यह सुविधा उपलब्ध होगी।</p>
                    </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="app">
                 <Card>
                    <CardHeader>
                        <CardTitle>मोबाइल ऐप सेटिंग्स</CardTitle>
                    </CardHeader>
                     <CardContent className="space-y-4">
                        <div className="flex items-center justify-between rounded-lg border p-3">
                            <div className="space-y-0.5">
                                <Label>ऐप थीम</Label>
                                <CardDescription>ऐप का लुक डार्क, लाइट या सिस्टम डिफॉल्ट पर सेट करें।</CardDescription>
                            </div>
                            <Tabs onValueChange={(v) => setTheme(v as any)} value={theme} className="w-auto">
                                <TabsList>
                                    <TabsTrigger value="light" className="gap-1">
                                        <Sun className="h-4 w-4" />
                                        लाइट
                                    </TabsTrigger>
                                    <TabsTrigger value="dark" className="gap-1">
                                        <Moon className="h-4 w-4" />
                                        डार्क
                                    </TabsTrigger>
                                    <TabsTrigger value="system" className="gap-1">
                                        <Laptop className="h-4 w-4" />
                                        सिस्टम
                                    </TabsTrigger>
                                </TabsList>
                            </Tabs>
                        </div>
                         <div className="flex items-center justify-between rounded-lg border p-3">
                            <div className="space-y-0.5">
                                <Label>पुश नोटिफिकेशन</Label>
                                <CardDescription>नए ऑर्डर और अलर्ट्स के लिए।</CardDescription>
                            </div>
                            <Switch defaultChecked/>
                        </div>
                    </CardContent>
                     <CardFooter>
                        <Button onClick={handleSave}>सेव करें</Button>
                    </CardFooter>
                </Card>
              </TabsContent>

               <TabsContent value="security">
                 <Card>
                    <CardHeader>
                        <CardTitle>सुरक्षा & एक्सेस कंट्रोल</CardTitle>
                    </CardHeader>
                     <CardContent className="space-y-4">
                         <div className="flex items-center justify-between rounded-lg border p-3">
                            <div className="space-y-0.5">
                                <Label>2-फैक्टर ऑथेंटिकेशन</Label>
                                <CardDescription>अतिरिक्त सुरक्षा के लिए OTP इनेबल करें।</CardDescription>
                            </div>
                            <Switch defaultChecked/>
                        </div>
                        <Button variant="outline">यूजर मैनेज करें</Button>
                    </CardContent>
                     <CardFooter>
                        <Button onClick={handleSave}>सेव करें</Button>
                    </CardFooter>
                </Card>
              </TabsContent>

            </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
