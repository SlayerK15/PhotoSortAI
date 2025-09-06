import React, { useState, useEffect } from "react";
import { Guest } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Plus, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";

import GuestGrid from "../components/guests/GuestGrid";
import GuestForm from "../components/guests/GuestForm";

export default function Guests() {
  const navigate = useNavigate();
  const [guests, setGuests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingGuest, setEditingGuest] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadGuests();
  }, []);

  const loadGuests = async () => {
    setIsLoading(true);
    const data = await Guest.list("-created_date");
    setGuests(data);
    setIsLoading(false);
  };

  const handleSaveGuest = async (guestData) => {
    if (editingGuest) {
      await Guest.update(editingGuest.id, guestData);
    } else {
      await Guest.create(guestData);
    }
    
    setShowForm(false);
    setEditingGuest(null);
    loadGuests();
  };

  const handleEditGuest = (guest) => {
    setEditingGuest(guest);
    setShowForm(true);
  };

  const filteredGuests = guests.filter(guest => 
    guest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    guest.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (guest.event_name && guest.event_name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (showForm) {
    return (
      <GuestForm
        guest={editingGuest}
        onSave={handleSaveGuest}
        onCancel={() => {
          setShowForm(false);
          setEditingGuest(null);
        }}
      />
    );
  }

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
              <h1 className="text-3xl font-bold text-slate-900">Guest Management</h1>
              <p className="text-slate-600 mt-1">
                Manage guest profiles for facial recognition matching
              </p>
            </div>
          </div>
          
          <Button 
            onClick={() => setShowForm(true)}
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Guest
          </Button>
        </motion.div>

        {/* Search Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative mb-8 max-w-md"
        >
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <Input
            placeholder="Search guests by name, email, or event..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-white/80 backdrop-blur-sm border-slate-200/60"
          />
        </motion.div>

        {/* Guest Grid */}
        <GuestGrid 
          guests={filteredGuests}
          isLoading={isLoading}
          onEditGuest={handleEditGuest}
          searchTerm={searchTerm}
        />
      </div>
    </div>
  );
}