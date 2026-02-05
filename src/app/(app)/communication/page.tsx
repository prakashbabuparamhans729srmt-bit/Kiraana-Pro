import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Bot } from "lucide-react";

export default function CommunicationPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-4 text-2xl">
          <div className="p-3 bg-primary/10 rounded-full flex items-center justify-center">
            <Bot className="w-7 h-7 text-primary" />
          </div>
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
