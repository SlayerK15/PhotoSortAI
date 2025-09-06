import React from 'react';
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Clock, CheckCircle, AlertCircle, Camera } from "lucide-react";
import { format } from "date-fns";

const statusConfig = {
  uploaded: { color: "bg-blue-100 text-blue-800", icon: Clock },
  processing: { color: "bg-amber-100 text-amber-800", icon: Clock },
  completed: { color: "bg-green-100 text-green-800", icon: CheckCircle },
  failed: { color: "bg-red-100 text-red-800", icon: AlertCircle }
};

export default function ProcessingQueue({ photos, isLoading }) {
  const processingPhotos = photos.filter(p => 
    p.processing_status === 'processing' || p.processing_status === 'uploaded'
  ).slice(0, 5);

  const recentCompleted = photos.filter(p => 
    p.processing_status === 'completed'
  ).slice(0, 3);

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-slate-600" />
          Processing Queue
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            {Array(3).fill(0).map((_, i) => (
              <div key={i} className="flex items-center gap-4 p-4 border rounded-lg">
                <Skeleton className="w-12 h-12 rounded-lg" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-32 mb-2" />
                  <Skeleton className="h-3 w-20" />
                </div>
                <Skeleton className="h-6 w-16 rounded-full" />
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {processingPhotos.length > 0 ? (
              processingPhotos.map((photo, index) => {
                const StatusIcon = statusConfig[photo.processing_status]?.icon || Clock;
                return (
                  <motion.div
                    key={photo.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                      <Camera className="w-6 h-6 text-slate-500" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-slate-900 truncate">{photo.filename}</p>
                      <p className="text-sm text-slate-500">
                        {format(new Date(photo.created_date), "MMM d, h:mm a")}
                      </p>
                    </div>
                    <Badge className={statusConfig[photo.processing_status]?.color}>
                      <StatusIcon className="w-3 h-3 mr-1" />
                      {photo.processing_status}
                    </Badge>
                  </motion.div>
                );
              })
            ) : (
              <div className="text-center py-8">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                <p className="text-slate-600 font-medium">All photos processed!</p>
                <p className="text-sm text-slate-500">Upload new photos to see them here.</p>
              </div>
            )}

            {recentCompleted.length > 0 && (
              <div className="border-t border-slate-200 pt-4 mt-6">
                <h4 className="font-medium text-slate-700 mb-3">Recently Completed</h4>
                <div className="space-y-2">
                  {recentCompleted.map(photo => (
                    <div key={photo.id} className="flex items-center gap-3 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-slate-600 truncate">{photo.filename}</span>
                      <span className="text-slate-400 ml-auto">{photo.faces_detected} faces</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}