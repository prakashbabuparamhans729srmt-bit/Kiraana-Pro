import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Store, PlusCircle, Wifi, WifiOff } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const stores = [
    { name: "राजू किराना (मुख्य)", location: "मुंबई, महाराष्ट्र", status: "Online" },
];

export default function MultiStorePage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-4 text-2xl">
                <div className="p-3 bg-primary/10 rounded-full flex items-center justify-center">
                    <Store className="w-7 h-7 text-primary" />
                </div>
              मल्टी-स्टोर मैनेजमेंट
            </CardTitle>
            <CardDescription>अपनी सभी दुकानों को एक ही जगह से मैनेज करें।</CardDescription>
          </div>
           <Button>
            <PlusCircle className="mr-2 h-4 w-4" /> नई दुकान जोड़ें
          </Button>
        </CardHeader>
        <CardContent>
           <div className="border rounded-lg">
             <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>दुकान का नाम</TableHead>
                  <TableHead>लोकेशन</TableHead>
                  <TableHead>स्टेटस</TableHead>
                  <TableHead className="text-right">एक्शन्स</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                 {stores.map((store) => (
                    <TableRow key={store.name}>
                        <TableCell className="font-medium">{store.name}</TableCell>
                        <TableCell>{store.location}</TableCell>
                        <TableCell>
                            <Badge variant={store.status === "Online" ? "secondary" : "destructive"} className={store.status === "Online" ? "bg-green-500/10 text-green-500 border-green-500/20" : ""}>
                                {store.status === "Online" ? <Wifi className="mr-2 h-4 w-4"/> : <WifiOff className="mr-2 h-4 w-4"/>}
                                {store.status}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                           <Button variant="ghost">मैनेज करें</Button>
                        </TableCell>
                    </TableRow>
                 ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
