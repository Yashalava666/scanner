import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Square, RotateCcw, Activity, Clock, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";
import { formatDistanceToNow } from "date-fns";

interface BotStatus {
  running: boolean;
  lastCheckTs: string | null;
  alertsToday: number;
}

export default function Dashboard() {
  const { toast } = useToast();

  const { data: status, isLoading } = useQuery<BotStatus>({
    queryKey: ["/api/status"],
    refetchInterval: 5000,
  });

  const controlMutation = useMutation({
    mutationFn: async (action: "start" | "stop" | "restart") => {
      const response = await fetch("/api/control", {
        method: "POST",
        body: JSON.stringify({ action }),
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) throw new Error("Failed to control bot");
      return response.json();
    },
    onSuccess: (_, action) => {
      queryClient.invalidateQueries({ queryKey: ["/api/status"] });
      toast({
        title: "Success",
        description: `Bot ${action} command sent`,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to control bot",
        variant: "destructive",
      });
    },
  });

  const handleControl = (action: "start" | "stop" | "restart") => {
    controlMutation.mutate(action);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b">
          <div className="px-4 pt-3 pb-4">
            <h1 className="text-[34px] font-bold tracking-tight">Dashboard</h1>
          </div>
        </header>
        <main className="px-4 py-4">
          <div className="max-w-2xl mx-auto space-y-4">
            <Card className="p-6 animate-pulse">
              <div className="h-20 bg-muted rounded" />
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
          <h1 className="text-[34px] font-bold tracking-tight">Dashboard</h1>
        </div>
      </header>

      <main className="px-4 py-4">
        <div className="max-w-2xl mx-auto space-y-4">
          {/* Status Card */}
          <Card className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Bot Status</h2>
                <Badge
                  variant={status?.running ? "default" : "secondary"}
                  className="gap-1.5"
                  data-testid="badge-bot-status"
                >
                  <Activity className="h-3.5 w-3.5" />
                  {status?.running ? "Running" : "Stopped"}
                </Badge>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>Last Check</span>
                  </div>
                  <p className="text-lg font-medium" data-testid="text-last-check">
                    {status?.lastCheckTs
                      ? formatDistanceToNow(new Date(status.lastCheckTs), {
                          addSuffix: true,
                        })
                      : "Never"}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <TrendingUp className="h-4 w-4" />
                    <span>Alerts Today</span>
                  </div>
                  <p className="text-lg font-medium" data-testid="text-alerts-today">
                    {status?.alertsToday || 0}
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Control Card */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Bot Control</h2>
            <div className="grid grid-cols-3 gap-3">
              <Button
                onClick={() => handleControl("start")}
                disabled={controlMutation.isPending || status?.running}
                className="gap-2"
                data-testid="button-start"
              >
                <Play className="h-4 w-4" />
                Start
              </Button>
              <Button
                onClick={() => handleControl("stop")}
                disabled={controlMutation.isPending || !status?.running}
                variant="destructive"
                className="gap-2"
                data-testid="button-stop"
              >
                <Square className="h-4 w-4" />
                Stop
              </Button>
              <Button
                onClick={() => handleControl("restart")}
                disabled={controlMutation.isPending}
                variant="outline"
                className="gap-2"
                data-testid="button-restart"
              >
                <RotateCcw className="h-4 w-4" />
                Restart
              </Button>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
