import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Store } from "lucide-react";

export default function MarketplacePage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl">
          <Store />
          मार्केटप्लेस & ग्रोथ
        </CardTitle>
        <CardDescription>
          यह पेज निर्माणाधीन है। यहाँ आप अपनी मार्केटप्लेस परफॉर्मेंस देख पाएंगे।
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>जल्द आ रहा है...</p>
      </CardContent>
    </Card>
  );
}
