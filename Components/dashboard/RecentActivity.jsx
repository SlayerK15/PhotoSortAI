import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Activity, Camera, Users, UserCheck } from "lucide-react";
import { format } from "date-fns";

export default function RecentActivity({ photos, guests, matches, isLoading }) {
  const recentActivities = [];

  // Add recent photos
  photos.slice(0, 3).forEach(photo => {
    recentActivities.push({
      id: photo.id,
      type: 'photo_uploaded',
      title: `Photo uploaded: ${photo.filename}`,
      time: photo.created_date,
      icon: Camera,
      color: 'text-blue-600'
    });
  });

  // Add recent guests
  guests.slice(0, 2).forEach(guest => {
    recentActivities.push({
      id: guest.id,
      type: 'guest_added',
      title: `Guest registered: ${guest.name}`,
      time: guest.created_date,
      icon: Users,
      color: 'text-purple-600'
    });
  });

  // Add recent matches
  matches.slice(0, 2).forEach(match => {
    recentActivities.push({
      id: match.id,
      type: 'match_found',
      title: `Photo match confirmed`,
      time: match.created_date,
      icon: UserCheck,
      color: 'text-green-600'
    });
  });

  // Sort by time
  recentActivities.sort((a, b) => new Date(b.time) - new Date(a.time));
  const displayActivities = recentActivities.slice(0, 8);

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-slate-600" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            {Array(5).fill(0).map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <Skeleton className="w-8 h-8 rounded-full" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-48 mb-1" />
                  <Skeleton className="h-3 w-20" />
                </div>
              </div>
            ))}
          </div>
        ) : displayActivities.length > 0 ? (
          <div className="space-y-4">
            {displayActivities.map((activity, index) => {
              const IconComponent = activity.icon;
              return (
                <div key={activity.id} className="flex items-center gap-4 py-2">
                  <div className={`p-2 rounded-full bg-slate-100`}>
                    <IconComponent className={`w-4 h-4 ${activity.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900 text-sm">{activity.title}</p>
                    <p className="text-xs text-slate-500">
                      {format(new Date(activity.time), "MMM d, h:mm a")}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8">
            <Activity className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-600">No recent activity</p>
            <p className="text-sm text-slate-500">Start by uploading photos or adding guests.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}