import React, { useState, useEffect } from "react";
import { Photo, Guest, PhotoMatch } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Search, Filter, Grid3X3, List } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";

import PhotoGallery from "../components/photos/PhotoGallery";
import PhotoFilters from "../components/photos/PhotoFilters";
import PhotoStats from "../components/photos/PhotoStats";

export default function Photos() {
  const navigate = useNavigate();
  const [photos, setPhotos] = useState([]);
  const [guests, setGuests] = useState([]);
  const [matches, setMatches] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("grid"); // grid or list
  const [filters, setFilters] = useState({
    status: "all",
    event: "all",
    faces: "all"
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [photosData, guestsData, matchesData] = await Promise.all([
        Photo.list("-created_date"),
        Guest.list("-created_date"),
        PhotoMatch.list("-created_date")
      ]);
      
      setPhotos(photosData);
      setGuests(guestsData);
      setMatches(matchesData);
    } catch (error) {
      console.error("Error loading data:", error);
    }
    setIsLoading(false);
  };

  // Filter photos based on search and filters
  const filteredPhotos = photos.filter(photo => {
    const matchesSearch = !searchTerm || 
      photo.filename.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (photo.event_name && photo.event_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (photo.photographer && photo.photographer.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = filters.status === "all" || photo.processing_status === filters.status;
    
    const matchesEvent = filters.event === "all" || 
      (photo.event_name && photo.event_name === filters.event);

    const matchesFaces = filters.faces === "all" || 
      (filters.faces === "no_faces" && photo.faces_detected === 0) ||
      (filters.faces === "has_faces" && photo.faces_detected > 0);

    return matchesSearch && matchesStatus && matchesEvent && matchesFaces;
  });

  const events = [...new Set(photos.map(p => p.event_name).filter(Boolean))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8"
        >
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigate(createPageUrl("Dashboard"))}
              className="bg-white/80 backdrop-blur-sm"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Photo Gallery</h1>
              <p className="text-slate-600 mt-1">
                Browse and manage your processed photos
              </p>
            </div>
          </div>
          
          {/* View Toggle */}
          <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-lg p-1 border border-slate-200/60">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("grid")}
            >
              <Grid3X3 className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("list")}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>

        {/* Stats */}
        <PhotoStats photos={photos} matches={matches} isLoading={isLoading} />

        {/* Search and Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row gap-4 mb-8"
        >
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <Input
              placeholder="Search photos by filename, event, or photographer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white/80 backdrop-blur-sm border-slate-200/60"
            />
          </div>
          
          <PhotoFilters
            filters={filters}
            onFiltersChange={setFilters}
            events={events}
          />
        </motion.div>

        {/* Photo Gallery */}
        <PhotoGallery
          photos={filteredPhotos}
          guests={guests}
          matches={matches}
          isLoading={isLoading}
          viewMode={viewMode}
          searchTerm={searchTerm}
        />
      </div>
    </div>
  );
}