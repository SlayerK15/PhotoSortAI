import React from 'react';
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, Mail, Calendar, Camera, Edit, Image as ImageIcon } from "lucide-react";
import { format } from "date-fns";

const GuestCard = ({ guest, onEdit, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.05 }}
  >
    <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60 hover:shadow-lg transition-all duration-300 group">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center">
              {guest.reference_photo_url ? (
                <img 
                  src={guest.reference_photo_url} 
                  alt={guest.name}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <Users className="w-6 h-6 text-purple-600" />
              )}
            </div>
            <div>
              <h3 className="font-bold text-slate-900">{guest.name}</h3>
              <div className="flex items-center gap-1 text-sm text-slate-500">
                <Mail className="w-3 h-3" />
                {guest.email}
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(guest)}
            className="opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Edit className="w-4 h-4" />
          </Button>
        </div>

        <div className="space-y-3">
          {guest.event_name && (
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="w-4 h-4 text-slate-400" />
              <span className="text-slate-600">{guest.event_name}</span>
            </div>
          )}

          {guest.phone && (
            <div className="text-sm text-slate-600">
              📞 {guest.phone}
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <Badge 
              variant="outline" 
              className={`${guest.status === 'active' ? 'border-green-200 text-green-800' : 'border-slate-200 text-slate-600'}`}
            >
              {guest.status}
            </Badge>
            
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Camera className="w-3 h-3" />
              <span>{guest.photos_matched || 0} photos</span>
            </div>
          </div>

          <div className="text-xs text-slate-400 pt-2 border-t border-slate-100">
            Added {format(new Date(guest.created_date), "MMM d, yyyy")}
          </div>
        </div>
      </CardContent>
    </Card>
  </motion.div>
);

export default function GuestGrid({ guests, isLoading, onEditGuest, searchTerm }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array(6).fill(0).map((_, i) => (
          <Card key={i} className="bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-start gap-3 mb-4">
                <Skeleton className="w-12 h-12 rounded-full" />
                <div className="flex-1">
                  <Skeleton className="h-5 w-32 mb-2" />
                  <Skeleton className="h-4 w-40" />
                </div>
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-32" />
                <div className="flex justify-between pt-2">
                  <Skeleton className="h-6 w-16 rounded-full" />
                  <Skeleton className="h-4 w-20" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (guests.length === 0 && !searchTerm) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-16"
      >
        <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl mx-auto mb-6 flex items-center justify-center">
          <Users className="w-12 h-12 text-purple-600" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">No guests yet</h3>
        <p className="text-slate-600 mb-6 max-w-md mx-auto">
          Start by adding guest profiles with reference photos for accurate facial recognition matching.
        </p>
        <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
          <Users className="w-4 h-4 mr-2" />
          Add Your First Guest
        </Button>
      </motion.div>
    );
  }

  if (guests.length === 0 && searchTerm) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-16"
      >
        <div className="w-16 h-16 bg-slate-100 rounded-xl mx-auto mb-4 flex items-center justify-center">
          <Users className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-2">No guests found</h3>
        <p className="text-slate-600">
          No guests match your search criteria. Try adjusting your search terms.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {guests.map((guest, index) => (
        <GuestCard
          key={guest.id}
          guest={guest}
          onEdit={onEditGuest}
          index={index}
        />
      ))}
    </div>
  );
}