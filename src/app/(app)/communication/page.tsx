import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Bot } from "lucide-react";

export default function CommunicationPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl">
          <Bot />
          कम्युनिकेशन & सपोर्ट
        </CardTitle>
        <CardDescription>
          यह पेज निर्माणाधीन है। यहाँ आप ग्राहकों के साथ चैट और नोटिफिकेशन मैनेज कर पाएंगे।
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>जल्द आ रहा है...</p>
      </CardContent>
    </Card>
  );
}
