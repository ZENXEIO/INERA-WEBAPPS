'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  LayoutGrid,
  MoreHorizontal,
  Folder,
  Star,
  History,
  Trash2,
  Settings,
  User,
  PlusCircle,
} from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function DashboardPage() {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background">
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2">
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="font-semibold text-sm">INERA</span>
                <span className="text-xs text-muted-foreground">Workspace</span>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Projects">
                  <Folder />
                  <span>Projects</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Favorites">
                  <Star />
                  <span>Favorites</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Recent">
                  <History />
                  <span>Recent</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Trash">
                  <Trash2 />
                  <span>Trash</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Settings">
                  <Settings />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Account">
                  <User />
                  <span>Account</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex justify-between items-center mb-6">
                <SidebarTrigger />
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    New Project
                </Button>
            </div>
            
            <Tabs defaultValue="workspaces">
              <TabsList className="bg-transparent p-0 border-b border-border rounded-none">
                <TabsTrigger
                  value="workspaces"
                  className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none text-base"
                >
                  My workspaces
                </TabsTrigger>
                <TabsTrigger
                  value="shared"
                  className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none text-base"
                >
                  Shared with me
                </TabsTrigger>
              </TabsList>
              <TabsContent value="workspaces" className="pt-6">
                <Card className="max-w-lg bg-card border-border/60 hover:bg-accent hover:border-accent-foreground/30 transition-colors cursor-pointer">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-gradient-to-br from-orange-500 to-purple-600 rounded-lg">
                        <LayoutGrid className="text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-foreground">Website</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>studio-2804127468</span>
                          <span>•</span>
                          <span>Accessed 5 minutes ago</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="h-8 w-px bg-border" />
                      <button className="text-muted-foreground hover:text-foreground">
                        <MoreHorizontal />
                        <span className="sr-only">More options</span>
                      </button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="shared">
                <div className="py-12 text-center text-muted-foreground">
                    <p>No projects have been shared with you.</p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
