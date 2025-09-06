import React from 'react';
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Camera, 
  Users, 
  Image as ImageIcon, 
  Clock, 
  CheckCircle, 
  TrendingUp,
  Zap,
  UserCheck
} from "lucide-react";

const StatCard = ({ title, value, icon: Icon, gradient, trend, delay = 0, isLoading }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
  >
    <Card className={`relative overflow-hidden ${gradient} border-0`}>
      <div className="absolute top-0 right-0 w-32 h-32 transform translate-x-8 -translate-y-8 bg-white/10 rounded-full" />
      <CardHeader className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-white/80 font-medium text-sm">{title}</p>
            {isLoading ? (
              <Skeleton className="h-8 w-20 mt-2 bg-white/20" />
            ) : (
              <CardTitle className="text-3xl font-bold text-white mt-2">
                {value}
              </CardTitle>
            )}
          </div>
          <div className="p-3 rounded-xl bg-white/20 backdrop-blur-sm">
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
        {trend && (
          <div className="flex items-center mt-4 text-sm">
            <TrendingUp className="w-4 h-4 mr-1 text-white/80" />
            <span className="text-white/80 font-medium">{trend}</span>
          </div>
        )}
      </CardHeader>
    </Card>
  </motion.div>
);

export default function StatsGrid({ stats, isLoading }) {
  const statCards = [
    {
      title: "Total Photos",
      value: stats.totalPhotos,
      icon: Camera,
      gradient: "bg-gradient-to-br from-blue-500 to-blue-600",
      trend: "↑ 12% this week"
    },
    {
      title: "Registered Guests", 
      value: stats.totalGuests,
      icon: Users,
      gradient: "bg-gradient-to-br from-purple-500 to-purple-600",
      trend: "↑ 8% this week"
    },
    {
      title: "Photos Processing",
      value: stats.photosProcessing,
      icon: Clock,
      gradient: "bg-gradient-to-br from-amber-500 to-orange-500",
      trend: `Avg: ${stats.avgProcessingTime}`
    },
    {
      title: "Success Rate",
      value: `${stats.successRate}%`,
      icon: CheckCircle,
      gradient: "bg-gradient-to-br from-green-500 to-emerald-500",
      trend: "↑ 2% this month"
    },
    {
      title: "Matches Confirmed",
      value: stats.matchesConfirmed,
      icon: UserCheck,
      gradient: "bg-gradient-to-br from-indigo-500 to-indigo-600",
    },
    {
      title: "Photos Delivered",
      value: stats.matchesDelivered,
      icon: Zap,
      gradient: "bg-gradient-to-br from-pink-500 to-rose-500",
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {statCards.map((stat, index) => (
        <StatCard
          key={stat.title}
          {...stat}
          delay={index * 0.1}
          isLoading={isLoading}
        />
      ))}
    </div>
  );
}