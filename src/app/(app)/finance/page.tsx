import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Landmark, ArrowUpRight, ArrowDownLeft, Wallet } from "lucide-react";

const financeMetrics = [
    { label: "कुल आय", value: "₹25,500", icon: ArrowUpRight, color: "text-green-500" },
    { label: "कुल खर्च", value: "₹18,200", icon: ArrowDownLeft, color: "text-red-500" },
    { label: "कुल मुनाफा", value: "₹7,300", icon: Wallet, color: "text-primary" },
];


export default function FinancePage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Landmark />
            फाइनेंस डैशबोर्ड
          </CardTitle>
          <CardDescription>अपनी दुकान की आर्थिक स्थिति का अवलोकन करें।</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            {financeMetrics.map((metric) => (
                <div key={metric.label} className="p-4 bg-muted/50 rounded-lg">
                    <div className={`p-3 bg-primary/10 rounded-full text-primary mb-2 flex items-center justify-center w-fit mx-auto ${metric.color}`}>
                        <metric.icon className="w-5 h-5" />
                    </div>
                    <p className="text-2xl font-bold">{metric.value}</p>
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                </div>
            ))}
        </CardContent>
      </Card>
       <Card>
        <CardHeader>
          <CardTitle>हाल के लेनदेन</CardTitle>
        </CardHeader>
        <CardContent>
           <div className="border rounded-lg">
             <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>तारीख</TableHead>
                  <TableHead>विवरण</TableHead>
                  <TableHead>कैटेगरी</TableHead>
                  <TableHead className="text-right">राशि</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                 <TableRow>
                    <TableCell colSpan={4} className="text-center h-24 text-muted-foreground">
                        अभी कोई लेनदेन नहीं है।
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
