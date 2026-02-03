import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Bot } from "lucide-react";

export default function AiAssistantPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot />
            AI असिस्टेंट
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p>यह पेज निर्माणाधीन है। (This page is under construction.)</p>
        </CardContent>
      </Card>
    </div>
  );
}
