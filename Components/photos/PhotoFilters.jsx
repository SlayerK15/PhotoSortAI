import React from 'react';
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Filter } from "lucide-react";

export default function PhotoFilters({ filters, onFiltersChange, events }) {
  const handleFilterChange = (key, value) => {
    onFiltersChange(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2 text-sm text-slate-600">
        <Filter className="w-4 h-4" />
        <span className="font-medium">Filters:</span>
      </div>
      
      <Select
        value={filters.status}
        onValueChange={(value) => handleFilterChange('status', value)}
      >
        <SelectTrigger className="w-32 bg-white/80 backdrop-blur-sm border-slate-200/60">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="uploaded">Uploaded</SelectItem>
          <SelectItem value="processing">Processing</SelectItem>
          <SelectItem value="completed">Completed</SelectItem>
          <SelectItem value="failed">Failed</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={filters.event}
        onValueChange={(value) => handleFilterChange('event', value)}
      >
        <SelectTrigger className="w-40 bg-white/80 backdrop-blur-sm border-slate-200/60">
          <SelectValue placeholder="Event" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Events</SelectItem>
          {events.map(event => (
            <SelectItem key={event} value={event}>{event}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.faces}
        onValueChange={(value) => handleFilterChange('faces', value)}
      >
        <SelectTrigger className="w-32 bg-white/80 backdrop-blur-sm border-slate-200/60">
          <SelectValue placeholder="Faces" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Photos</SelectItem>
          <SelectItem value="has_faces">With Faces</SelectItem>
          <SelectItem value="no_faces">No Faces</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}