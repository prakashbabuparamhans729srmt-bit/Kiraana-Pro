import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Truck, PlusCircle } from "lucide-react";

export default function SuppliersPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-4 text-2xl">
                <div className="p-3 bg-primary/10 rounded-full flex items-center justify-center">
                    <Truck className="w-7 h-7 text-primary" />
                </div>
              सप्लायर मैनेजमेंट
            </CardTitle>
            <CardDescription>अपने सप्लायर्स की सूची और जानकारी मैनेज करें।</CardDescription>
          </div>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" /> नया सप्लायर
          </Button>
        </CardHeader>
        <CardContent>
           <div className="border rounded-lg">
             <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>सप्लायर का नाम</TableHead>
                  <TableHead>कैटेगरी</TableHead>
                  <TableHead>फ़ोन नंबर</TableHead>
                  <TableHead>आखिरी ऑर्डर</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                 <TableRow>
                    <TableCell colSpan={4} className="text-center h-24 text-muted-foreground">
                        अभी कोई सप्लायर नहीं है।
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
