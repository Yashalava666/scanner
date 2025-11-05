import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Save, Server, MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";

interface BotSettings {
  baseUrl: string | null;
  mode: string;
  hasToken: boolean;
  hasChatId: boolean;
}

export default function Settings() {
  const { toast } = useToast();
  const [baseUrl, setBaseUrl] = useState("");
  const [telegramBotToken, setTelegramBotToken] = useState("");
  const [telegramAdminChatId, setTelegramAdminChatId] = useState("");
  const [mode, setMode] = useState("rest");

  const { data: settings, isLoading } = useQuery<BotSettings>({
    queryKey: ["/api/settings"],
  });

  useEffect(() => {
    if (settings) {
      setBaseUrl(settings.baseUrl || "");
      setMode(settings.mode);
    }
  }, [settings]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/settings", {
        method: "POST",
        body: JSON.stringify({
          baseUrl: baseUrl || null,
          telegramBotToken: telegramBotToken || undefined,
          telegramAdminChatId: telegramAdminChatId || undefined,
          mode,
        }),
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) throw new Error("Failed to save");
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
      setTelegramBotToken("");
      setTelegramAdminChatId("");
      toast({
        title: "Saved",
        description: "Settings have been updated",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save settings",
        variant: "destructive",
      });
    },
  });

  const handleSave = () => {
    saveMutation.mutate();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b">
          <div className="px-4 pt-3 pb-4">
            <h1 className="text-[34px] font-bold tracking-tight">Settings</h1>
          </div>
        </header>
        <main className="px-4 py-4">
          <div className="max-w-2xl mx-auto">
            <Card className="p-6 animate-pulse">
              <div className="h-60 bg-muted rounded" />
            </Card>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b">
        <div className="px-4 pt-3 pb-4">
          <h1 className="text-[34px] font-bold tracking-tight">Settings</h1>
        </div>
      </header>

      <main className="px-4 py-4">
        <div className="max-w-2xl mx-auto space-y-4">
          <Card className="p-6 space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-4">Backend Mode</h2>
              <div className="space-y-2">
                <Label>Integration Mode</Label>
                <Select value={mode} onValueChange={setMode}>
                  <SelectTrigger data-testid="select-mode">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rest">
                      <div className="flex items-center gap-2">
                        <Server className="h-4 w-4" />
                        REST API
                      </div>
                    </SelectItem>
                    <SelectItem value="telegram">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="h-4 w-4" />
                        Telegram Direct
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {mode === "rest" && (
              <div className="border-t pt-6">
                <h2 className="text-xl font-semibold mb-4">REST API Settings</h2>
                <div className="space-y-2">
                  <Label htmlFor="base-url">Base URL</Label>
                  <Input
                    id="base-url"
                    type="url"
                    value={baseUrl}
                    onChange={(e) => setBaseUrl(e.target.value)}
                    placeholder="https://my-bot.example.com/api"
                    data-testid="input-base-url"
                  />
                  <p className="text-sm text-muted-foreground">
                    The base URL for your bot's REST API
                  </p>
                </div>
              </div>
            )}

            <div className="border-t pt-6">
              <h2 className="text-xl font-semibold mb-4">Telegram Settings</h2>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="bot-token">Bot Token</Label>
                  <Input
                    id="bot-token"
                    type="password"
                    value={telegramBotToken}
                    onChange={(e) => setTelegramBotToken(e.target.value)}
                    placeholder={
                      settings?.hasToken
                        ? "••••••••••••••••"
                        : "Enter your Telegram bot token"
                    }
                    data-testid="input-bot-token"
                  />
                  <p className="text-sm text-muted-foreground">
                    {settings?.hasToken
                      ? "Token is configured. Enter new value to update."
                      : "Your Telegram bot token from @BotFather"}
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="chat-id">Admin Chat ID</Label>
                  <Input
                    id="chat-id"
                    type="text"
                    value={telegramAdminChatId}
                    onChange={(e) => setTelegramAdminChatId(e.target.value)}
                    placeholder={
                      settings?.hasChatId
                        ? "••••••••"
                        : "Your Telegram chat/user ID"
                    }
                    data-testid="input-chat-id"
                  />
                  <p className="text-sm text-muted-foreground">
                    {settings?.hasChatId
                      ? "Chat ID is configured. Enter new value to update."
                      : "The chat ID where the bot will send messages"}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <Button
                onClick={handleSave}
                disabled={saveMutation.isPending}
                className="w-full gap-2"
                data-testid="button-save-settings"
              >
                <Save className="h-4 w-4" />
                {saveMutation.isPending ? "Saving..." : "Save Settings"}
              </Button>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
