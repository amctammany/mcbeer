import {
  CalendarClockIcon,
  ClipboardClockIcon,
  LayoutDashboardIcon,
  LogInIcon,
  LogOutIcon,
  SettingsIcon,
} from "lucide-react";

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
//import { useSession } from "next-auth/react";
import Link from "next/link";
import NavLink from "./NavLink";
import { cachedAuth, verifySession } from "@/lib/verifySession";
import { auth } from "@/auth";
import { authClient } from "@/lib/authClient";
//make sure you're using the react client
import { createAuthClient } from "better-auth/react";
export async function NavBrewery() {
  // const session = authClient.useSession();
  //  const { isMobile } = useSidebar();
  //  const { data: session } = useSession();
  // const session = await verifySession();
  const session = await cachedAuth(); //authClient.useSession();

  const breweryId = session?.user?.defaultBreweryId;

  const items = [
    {
      url: "/brewery/${breweryId}",
      Icon: LayoutDashboardIcon,
      title: "Dashboard",
    },
    { url: "/schedule", Icon: CalendarClockIcon, title: "Schedule" },
    { url: "/inventory", Icon: SettingsIcon, title: "Inventory" },
    { url: "/batches", Icon: ClipboardClockIcon, title: "Batches" },
  ];
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Brewery</SidebarGroupLabel>

      <SidebarMenu>
        {items.map(({ url, Icon, title }) => (
          <SidebarMenuItem key={url} hidden={breweryId ? false : true}>
            <SidebarMenuButton
              render={
                <NavLink href={url}>
                  {Icon && <Icon />}
                  {title}
                </NavLink>
              }
            ></SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
