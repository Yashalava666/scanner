import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LayoutDashboard, ListFilter, Heart, Settings as SettingsIcon } from "lucide-react";
import Dashboard from "@/pages/Dashboard";
import Home from "@/pages/Home";
import Filters from "@/pages/Filters";
import Settings from "@/pages/Settings";
import NotFound from "@/pages/not-found";

function Navigation() {
  const [location, setLocation] = useLocation();

  const tabs = [
    { path: "/", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/alerts", icon: Heart, label: "Alerts" },
    { path: "/filters", icon: ListFilter, label: "Filters" },
    { path: "/settings", icon: SettingsIcon, label: "Settings" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t">
      <div className="flex items-center justify-around max-w-5xl mx-auto">
        {tabs.map(({ path, icon: Icon, label }) => {
          const isActive = location === path;
          return (
            <button
              key={path}
              onClick={() => setLocation(path)}
              className={`flex-1 flex flex-col items-center gap-1 py-2 hover-elevate active-elevate-2 transition-colors ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
              data-testid={`nav-${label.toLowerCase()}`}
            >
              <Icon className="h-6 w-6" />
              <span className="text-xs font-medium">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function Router() {
  return (
    <>
      <div className="pb-20">
        <Switch>
          <Route path="/" component={Dashboard} />
          <Route path="/alerts" component={Home} />
          <Route path="/filters" component={Filters} />
          <Route path="/settings" component={Settings} />
          <Route component={NotFound} />
        </Switch>
      </div>
      <Navigation />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
