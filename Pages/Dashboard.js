import React, { useState, useEffect } from "react";
import { Photo, Guest, PhotoMatch } from "@/entities/all";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Camera, 
  Users, 
  Image as ImageIcon, 
  Zap, 
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Upload,
  UserCheck
} from "lucide-react";
import { motion } from "framer-motion";

import StatsGrid from "../components/dashboard/StatsGrid";
import RecentActivity from "../components/dashboard/RecentActivity";
import ProcessingQueue from "../components/dashboard/ProcessingQueue";
import QuickActions from "../components/dashboard/QuickActions";

export default function Dashboard() {
  const [photos, setPhotos] = useState([]);
  const [guests, setGuests] = useState([]);
  const [matches, setMatches] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [photosData, guestsData, matchesData] = await Promise.all([
        Photo.list("-created_date", 50),
        Guest.list("-created_date", 50),
        PhotoMatch.list("-created_date", 50)
      ]);
      
      setPhotos(photosData);
      setGuests(guestsData);
      setMatches(matchesData);
    } catch (error) {
      console.error("Error loading data:", error);
    }
    setIsLoading(false);
  };

  const stats = {
    totalPhotos: photos.length,
    totalGuests: guests.length,
    photosProcessing: photos.filter(p => p.processing_status === 'processing').length,
    photosCompleted: photos.filter(p => p.processing_status === 'completed').length,
    matchesConfirmed: matches.filter(m => m.match_status === 'confirmed').length,
    matchesDelivered: matches.filter(m => m.match_status === 'delivered').length,
    avgProcessingTime: "3.2 min",
    successRate: photos.length > 0 ? Math.round((photos.filter(p => p.processing_status === 'completed').length / photos.length) * 100) : 0
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Zap className="w-4 h-4" />
            AI-Powered Photo Recognition
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Welcome to PhotoSort
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Automatically sort and deliver photos to your guests using advanced facial recognition technology
          </p>
        </motion.div>

        {/* Stats Grid */}
        <StatsGrid stats={stats} isLoading={isLoading} />

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Left Column - Recent Activity */}
          <div className="lg:col-span-2 space-y-8">
            <ProcessingQueue photos={photos} isLoading={isLoading} />
            <RecentActivity 
              photos={photos} 
              guests={guests} 
              matches={matches} 
              isLoading={isLoading} 
            />
          </div>

          {/* Right Column - Quick Actions & Summary */}
          <div className="space-y-8">
            <QuickActions />
            
            {/* System Status Card */}
            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-800">
                  <CheckCircle className="w-5 h-5" />
                  System Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-green-700">API Status</span>
                    <Badge className="bg-green-100 text-green-800">Online</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-green-700">Processing Power</span>
                    <Badge className="bg-green-100 text-green-800">Optimal</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-green-700">Storage</span>
                    <Badge className="bg-green-100 text-green-800">Available</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
            
          </div>
        </div>
      </div>
    </div>
  );
}