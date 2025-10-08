import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { MarketplaceProvider } from "@/contexts/MarketplaceContext";
import { MarketplaceSwitcher } from "@/components/MarketplaceSwitcher";
import { ThemeApplier } from "@/components/ThemeApplier";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Offers from "./pages/Offers";
import OfferDetails from "./pages/OfferDetails";
import Deals from "./pages/Deals";
import DealDetails from "./pages/DealDetails";
import Entitlements from "./pages/Entitlements";
import EntitlementDetails from "./pages/EntitlementDetails";
import Usage from "./pages/Usage";
import UsageDetails from "./pages/UsageDetails";
import Renewals from "./pages/Renewals";
import RenewalDetails from "./pages/RenewalDetails";
import Integrations from "./pages/Integrations";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <MarketplaceProvider>
          <ThemeApplier />
          <SidebarProvider>
            <div className="flex min-h-screen w-full">
              <AppSidebar />
              <div className="flex-1 flex flex-col">
                <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background px-6">
                  <SidebarTrigger />
                  <div className="flex-1" />
                  <MarketplaceSwitcher />
                </header>
              <main className="flex-1 p-6">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/offers" element={<Offers />} />
                  <Route path="/offers/:id" element={<OfferDetails />} />
                  <Route path="/deals" element={<Deals />} />
                  <Route path="/deals/:id" element={<DealDetails />} />
                  <Route path="/entitlements" element={<Entitlements />} />
                  <Route path="/entitlements/:id" element={<EntitlementDetails />} />
                  <Route path="/usage" element={<Usage />} />
                  <Route path="/usage/:id" element={<UsageDetails />} />
                  <Route path="/renewals" element={<Renewals />} />
                  <Route path="/renewals/:id" element={<RenewalDetails />} />
                  <Route path="/integrations" element={<Integrations />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              <footer className="border-t bg-background px-6 py-4">
                <div className="text-center text-sm text-muted-foreground">
                  Created by{" "}
                  <a
                    href="https://jellyfishtechnologies.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    Jellyfish Technologies
                  </a>
                </div>
              </footer>
            </div>
          </div>
        </SidebarProvider>
        </MarketplaceProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
