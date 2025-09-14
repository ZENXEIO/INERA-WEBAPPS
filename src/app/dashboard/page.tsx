'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LayoutGrid, MoreHorizontal } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="bg-background min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="workspaces">
          <TabsList className="bg-transparent p-0 border-b border-border rounded-none">
            <TabsTrigger
              value="workspaces"
              className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none"
            >
              My workspaces
            </TabsTrigger>
            <TabsTrigger
              value="shared"
              className="data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none"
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
    </div>
  );
}