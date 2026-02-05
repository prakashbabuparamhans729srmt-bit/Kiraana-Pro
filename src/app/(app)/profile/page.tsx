'use client';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { User, Camera } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useToast } from "@/hooks/use-toast";


export default function ProfilePage() {
  const userAvatar = PlaceHolderImages.find(img => img.id === 'sidebar-user-avatar');
  const { toast } = useToast();
  
  const handleSave = () => {
    toast({
        title: "प्रोफ़ाइल सेव की गई!",
        description: "आपकी जानकारी सफलतापूर्वक अपडेट हो गई है।",
    })
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Card className="max-w-2xl mx-auto w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <User />
            आपकी प्रोफाइल
          </CardTitle>
          <CardDescription>अपनी और अपनी दुकान की जानकारी यहाँ मैनेज करें।</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
                <div className="relative">
                    <Avatar className="h-24 w-24 border">
                        <AvatarImage src={userAvatar?.imageUrl} alt="राजू जी" />
                        <AvatarFallback>RJ</AvatarFallback>
                    </Avatar>
                     <Button size="icon" className="absolute bottom-0 right-0 rounded-full h-8 w-8">
                        <Camera className="h-4 w-4"/>
                        <span className="sr-only">Change photo</span>
                    </Button>
                </div>
                <div>
                    <h2 className="text-2xl font-bold">राजू जी</h2>
                    <p className="text-muted-foreground">राजू किराना</p>
                </div>
            </div>
          <div className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="name">पूरा नाम</Label>
              <Input id="name" defaultValue="राजू जी" />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="store-name">दुकान का नाम</Label>
              <Input id="store-name" defaultValue="राजू किराना" />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="phone">फ़ोन नंबर</Label>
              <Input id="phone" type="tel" defaultValue="+91 12345 67890" />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="address">दुकान का पता</Label>
              <Input id="address" defaultValue="123, गांधी नगर, मुंबई, महाराष्ट्र" />
            </div>
          </div>
        </CardContent>
        <CardFooter>
            <Button onClick={handleSave}>सेव करें</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
