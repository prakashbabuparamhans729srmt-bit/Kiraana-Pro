'use client'

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Store, BarChart, Settings, Power, PowerOff } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

const initialIntegrations = [
    {
        name: "Swiggy Instamart",
        logo: "/integrations/swiggy.png",
        description: "Swiggy के विशाल ग्राहक आधार तक पहुँचें।",
        live: true,
        stats: {
            orders: "125 आज",
            revenue: "₹12,500 आज",
        }
    },
    {
        name: "Zomato Blinkit",
        logo: "/integrations/blinkit.png",
        description: "Blinkit पर बेचकर अपनी बिक्री को पंख लगाएँ।",
        live: true,
         stats: {
            orders: "80 आज",
            revenue: "₹9,200 आज",
        }
    },
    {
        name: "Dunzo Daily",
        logo: "/integrations/dunzo.png",
        description: "Dunzo के माध्यम से हाइपरलोकल डिलीवरी करें।",
        live: false,
         stats: {
            orders: "0 आज",
            revenue: "₹0 आज",
        }
    }
];

// Placeholder for logos, as I can't add actual image files.
const getLogoPlaceholder = (name: string) => {
    const colors: {[key: string]: string} = {
        "Swiggy Instamart": "bg-orange-500",
        "Zomato Blinkit": "bg-red-500",
        "Dunzo Daily": "bg-green-500",
    }
    return (
        <div className={`w-16 h-16 rounded-lg flex items-center justify-center text-white font-bold text-xs ${colors[name]}`}>
            {name.split(' ')[0]}
        </div>
    )
}

export default function MarketplacePage() {
  const [integrations, setIntegrations] = useState(initialIntegrations);

  const handleToggle = (name: string, checked: boolean) => {
    setIntegrations(integrations.map(integ => 
        integ.name === name ? { ...integ, live: checked } : integ
    ));
  }

  return (
    <div>
        <Card className="mb-8">
        <CardHeader>
            <CardTitle className="flex items-center gap-4 text-2xl">
            <div className="p-3 bg-primary/10 rounded-full flex items-center justify-center">
                <Store className="w-7 h-7 text-primary" />
            </div>
            मार्केटप्लेस & ग्रोथ
            </CardTitle>
            <CardDescription>
            Swiggy, Zomato जैसे प्लेटफॉर्म्स के साथ इंटीग्रेट करें और अपनी दुकान की पहुँच बढ़ाएं।
            </CardDescription>
        </CardHeader>
        </Card>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {integrations.map(integration => (
                <Card key={integration.name} className="flex flex-col">
                    <CardHeader className="flex flex-row items-start gap-4">
                         {getLogoPlaceholder(integration.name)}
                        <div className="flex-grow">
                             <CardTitle>{integration.name}</CardTitle>
                            <CardDescription>{integration.description}</CardDescription>
                        </div>
                        <Switch 
                            checked={integration.live} 
                            onCheckedChange={(checked) => handleToggle(integration.name, checked)}
                            aria-label={`Toggle ${integration.name}`} 
                        />
                    </CardHeader>
                    <CardContent className="flex-grow space-y-4">
                        <div className="flex justify-between items-center text-sm p-3 bg-muted/50 rounded-lg">
                           <span className="text-muted-foreground">स्टेटस:</span>
                            <Badge variant={integration.live ? 'secondary' : 'destructive'} className={integration.live ? "bg-green-500/10 text-green-500 border-green-500/20" : ""}>
                                {integration.live ? <Power className="mr-1 h-3 w-3"/> : <PowerOff className="mr-1 h-3 w-3"/>}
                                {integration.live ? 'लाइव' : 'ऑफलाइन'}
                            </Badge>
                        </div>
                         <div className="flex justify-between items-center text-sm">
                           <span className="text-muted-foreground">आज के ऑर्डर्स:</span>
                           <span className="font-bold">{integration.stats.orders}</span>
                        </div>
                         <div className="flex justify-between items-center text-sm">
                           <span className="text-muted-foreground">आज की कमाई:</span>
                           <span className="font-bold">{integration.stats.revenue}</span>
                        </div>

                    </CardContent>
                    <CardFooter className="grid grid-cols-2 gap-2">
                        <Button variant="outline"><BarChart className="mr-2 h-4 w-4"/>एनालिटिक्स</Button>
                        <Button variant="ghost"><Settings className="mr-2 h-4 w-4"/>सेटिंग्स</Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
    </div>
  );
}
