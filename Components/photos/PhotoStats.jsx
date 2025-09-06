import React from 'react';
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Image as ImageIcon, Users, CheckCircle, Clock } from "lucide-react";

export default function PhotoStats({ photos, matches, isLoading }) {
  const stats = {
    total: photos.length,
    completed: photos.filter(p => p.processing_status === 'completed').length,
    processing: photos.filter(p => p.processing_status === 'processing').length,
    withFaces: photos.filter(p => p.faces_detected > 0).length,
    matched: matches.filter(m => m.match_status === 'confirmed').length
  };

  const statItems = [
    {
      label: "Total Photos",
      value: stats.total,
      icon: ImageIcon,
      color: "text-blue-600 bg-blue-100"
    },
    {
      label: "Completed",
      value: stats.completed,
      icon: CheckCircle,
      color: "text-green-600 bg-green-100"
    },
    {
      label: "Processing",
      value: stats.processing,
      icon: Clock,
      color: "text-amber-600 bg-amber-100"
    },
    {
      label: "With Faces",
      value: stats.withFaces,
      icon: Users,
      color: "text-purple-600 bg-purple-100"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
    >
      {statItems.map((stat, index) => (
        <Card key={stat.label} className="bg-white/80 backdrop-blur-sm border-slate-200/60">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${stat.color}`}>
                <stat.icon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm text-slate-600 font-medium">{stat.label}</p>
                {isLoading ? (
                  <Skeleton className="h-6 w-8" />
                ) : (
                  <p className="text-xl font-bold text-slate-900">{stat.value}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </motion.div>
  );
}