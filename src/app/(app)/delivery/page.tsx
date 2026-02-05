import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Bike, PlusCircle } from "lucide-react";

export default function DeliveryPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
           <div>
            <CardTitle className="flex items-center gap-4 text-2xl">
              <div className="p-3 bg-primary/10 rounded-full flex items-center justify-center">
                <Bike className="w-7 h-7 text-primary" />
              </div>
              डिलीवरी मैनेजमेंट
            </CardTitle>
            <CardDescription>होम डिलीवरी को ट्रैक और मैनेज करें।</CardDescription>
          </div>
           <Button>
            <PlusCircle className="mr-2 h-4 w-4" /> नई डिलीवरी शेड्यूल करें
          </Button>
        </CardHeader>
        <CardContent>
           <div className="border rounded-lg">
             <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ऑर्डर ID</TableHead>
                  <TableHead>ग्राहक</TableHead>
                  <TableHead>पता</TableHead>
                  <TableHead>स्टेटस</TableHead>
                  <TableHead>डिलीवरी बॉय</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                 <TableRow>
                    <TableCell colSpan={5} className="text-center h-24 text-muted-foreground">
                        आज कोई डिलीवरी नहीं है।
                    </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
