import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Upload, Users, Image as ImageIcon, Zap } from "lucide-react";

export default function QuickActions() {
  const actions = [
    {
      title: "Upload Photos",
      description: "Add new photos for processing",
      icon: Upload,
      href: createPageUrl("Upload"),
      color: "bg-blue-500 hover:bg-blue-600"
    },
    {
      title: "Manage Guests",
      description: "Add or edit guest profiles",
      icon: Users,
      href: createPageUrl("Guests"),
      color: "bg-purple-500 hover:bg-purple-600"
    },
    {
      title: "View Gallery",
      description: "Browse all processed photos",
      icon: ImageIcon,
      href: createPageUrl("Photos"),
      color: "bg-emerald-500 hover:bg-emerald-600"
    }
  ];

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-slate-600" />
          Quick Actions
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {actions.map((action) => {
          const IconComponent = action.icon;
          return (
            <Link key={action.title} to={action.href}>
              <Button 
                variant="outline" 
                className="w-full justify-start gap-3 h-auto p-4 hover:bg-slate-50 border-slate-200"
              >
                <div className={`p-2 rounded-lg ${action.color} text-white`}>
                  <IconComponent className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-slate-900">{action.title}</p>
                  <p className="text-sm text-slate-500">{action.description}</p>
                </div>
              </Button>
            </Link>
          );
        })}
      </CardContent>
    </Card>
  );
}