import { LayoutDashboard, FileText, Users, CheckCircle, Activity, RefreshCw, Plug, Settings } from "lucide-react";
import { NavLink } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { useMarketplace } from "@/contexts/MarketplaceContext";

const getMenuItems = (provider: "aws" | "azure") => [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Products", url: "/products", icon: Plug },
  { 
    title: provider === "aws" ? "Private Offers" : "MPO Offers", 
    url: "/offers", 
    icon: FileText 
  },
  { 
    title: provider === "aws" ? "ACE Deals" : "Co-sell", 
    url: "/deals", 
    icon: Users 
  },
  { 
    title: provider === "aws" ? "Entitlements" : "Subscriptions", 
    url: "/entitlements", 
    icon: CheckCircle 
  },
  { title: "Usage Metering", url: "/usage", icon: Activity },
  { title: "Renewals", url: "/renewals", icon: RefreshCw },
  { title: "Integrations", url: "/integrations", icon: Settings },
];

export function AppSidebar() {
  const { open } = useSidebar();
  const { provider } = useMarketplace();
  const menuItems = getMenuItems(provider);

  return (
    <Sidebar className="border-r border-sidebar-border">
      <SidebarContent>
        <div className="p-4 border-b border-sidebar-border">
          <h1 className="text-xl font-bold text-sidebar-foreground flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">H</span>
            </div>
            {open && <span>Hypersonic</span>}
          </h1>
        </div>
        
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/"}
                      className={({ isActive }) =>
                        isActive
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "hover:bg-sidebar-accent/50"
                      }
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
