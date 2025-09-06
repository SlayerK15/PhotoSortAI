import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Image as ImageIcon, 
  Users, 
  Calendar, 
  Camera,
  CheckCircle,
  Clock,
  AlertCircle,
  Eye
} from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";

const statusConfig = {
  uploaded: { color: "bg-blue-100 text-blue-800", icon: Clock },
  processing: { color: "bg-amber-100 text-amber-800", icon: Clock },
  completed: { color: "bg-green-100 text-green-800", icon: CheckCircle },
  failed: { color: "bg-red-100 text-red-800", icon: AlertCircle }
};

const PhotoCard = ({ photo, matches, index, viewMode }) => {
  const [showDetails, setShowDetails] = useState(false);
  const photoMatches = matches.filter(m => m.photo_id === photo.id);
  const StatusIcon = statusConfig[photo.processing_status]?.icon || Clock;

  if (viewMode === "list") {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.02 }}
      >
        <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 hover:shadow-md transition-all duration-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
                <img 
                  src={photo.file_url} 
                  alt={photo.filename}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-slate-900 truncate">{photo.filename}</h3>
                <div className="flex items-center gap-4 mt-1 text-sm text-slate-500">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {format(new Date(photo.created_date), "MMM d, yyyy")}
                  </div>
                  {photo.event_name && (
                    <span>{photo.event_name}</span>
                  )}
                  {photo.faces_detected > 0 && (
                    <div className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {photo.faces_detected} faces
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Badge className={statusConfig[photo.processing_status]?.color}>
                  <StatusIcon className="w-3 h-3 mr-1" />
                  {photo.processing_status}
                </Badge>
                
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => window.open(photo.file_url, '_blank')}
                >
                  <Eye className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      onHoverStart={() => setShowDetails(true)}
      onHoverEnd={() => setShowDetails(false)}
    >
      <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 overflow-hidden hover:shadow-xl transition-all duration-300 group">
        <div className="relative aspect-square">
          <img 
            src={photo.file_url} 
            alt={photo.filename}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          
          {/* Overlay with details */}
          <AnimatePresence>
            {showDetails && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4"
              >
                <div className="text-white space-y-2">
                  <h3 className="font-medium truncate">{photo.filename}</h3>
                  
                  <div className="flex items-center gap-4 text-sm">
                    {photo.faces_detected > 0 && (
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {photo.faces_detected} faces
                      </div>
                    )}
                    {photoMatches.length > 0 && (
                      <div className="flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        {photoMatches.length} matches
                      </div>
                    )}
                  </div>

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => window.open(photo.file_url, '_blank')}
                    className="self-start"
                  >
                    <Eye className="w-3 h-3 mr-1" />
                    View
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Status badge */}
          <div className="absolute top-3 right-3">
            <Badge className={statusConfig[photo.processing_status]?.color}>
              <StatusIcon className="w-3 h-3 mr-1" />
              {photo.processing_status}
            </Badge>
          </div>
        </div>

        <CardContent className="p-4">
          <div className="space-y-2">
            <h3 className="font-medium text-slate-900 truncate">{photo.filename}</h3>
            
            <div className="flex items-center justify-between text-sm text-slate-500">
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {format(new Date(photo.created_date), "MMM d")}
              </div>
              
              {photo.faces_detected > 0 && (
                <div className="flex items-center gap-1 text-purple-600">
                  <Users className="w-3 h-3" />
                  {photo.faces_detected}
                </div>
              )}
            </div>

            {photo.event_name && (
              <p className="text-xs text-slate-600 truncate">{photo.event_name}</p>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default function PhotoGallery({ photos, guests, matches, isLoading, viewMode, searchTerm }) {
  if (isLoading) {
    return (
      <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "space-y-4"}>
        {Array(8).fill(0).map((_, i) => (
          <Card key={i} className="bg-white/80 backdrop-blur-sm">
            {viewMode === "grid" ? (
              <>
                <div className="aspect-square">
                  <Skeleton className="w-full h-full" />
                </div>
                <CardContent className="p-4">
                  <Skeleton className="h-4 w-32 mb-2" />
                  <Skeleton className="h-3 w-20" />
                </CardContent>
              </>
            ) : (
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <Skeleton className="w-16 h-16 rounded-lg" />
                  <div className="flex-1">
                    <Skeleton className="h-4 w-40 mb-2" />
                    <Skeleton className="h-3 w-60" />
                  </div>
                  <Skeleton className="h-6 w-20 rounded-full" />
                </div>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    );
  }

  if (photos.length === 0 && !searchTerm) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-16"
      >
        <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl mx-auto mb-6 flex items-center justify-center">
          <ImageIcon className="w-12 h-12 text-blue-600" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">No photos yet</h3>
        <p className="text-slate-600 mb-6 max-w-md mx-auto">
          Upload your first batch of photos to get started with AI-powered recognition.
        </p>
        <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
          <Camera className="w-4 h-4 mr-2" />
          Upload Photos
        </Button>
      </motion.div>
    );
  }

  if (photos.length === 0 && searchTerm) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-16"
      >
        <div className="w-16 h-16 bg-slate-100 rounded-xl mx-auto mb-4 flex items-center justify-center">
          <ImageIcon className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-2">No photos found</h3>
        <p className="text-slate-600">
          No photos match your search criteria. Try adjusting your filters.
        </p>
      </motion.div>
    );
  }

  return (
    <div className={viewMode === "grid" ? 
      "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : 
      "space-y-4"
    }>
      {photos.map((photo, index) => (
        <PhotoCard
          key={photo.id}
          photo={photo}
          matches={matches}
          index={index}
          viewMode={viewMode}
        />
      ))}
    </div>
  );
}