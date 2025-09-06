import React from 'react';
import { Button } from "@/components/ui/button";
import { Upload, Image as ImageIcon, Camera } from "lucide-react";

export default function UploadZone({ onFileSelect, dragActive, fileInputRef }) {
  return (
    <div className={`p-12 transition-all duration-200 ${
      dragActive 
        ? "bg-blue-50 border-blue-300" 
        : "bg-gradient-to-br from-slate-50 to-blue-50/50"
    }`}>
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*"
        onChange={onFileSelect}
        className="hidden"
      />
      
      <div className="text-center max-w-md mx-auto">
        <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center">
          <div className="relative">
            <Camera className="w-10 h-10 text-blue-600" />
            <Upload className="w-5 h-5 text-purple-600 absolute -top-1 -right-1" />
          </div>
        </div>
        
        <h3 className="text-2xl font-bold text-slate-900 mb-3">
          Drop your photos here
        </h3>
        <p className="text-slate-600 mb-6">
          Or click to browse and select multiple images from your device
        </p>
        
        <Button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
          size="lg"
        >
          <ImageIcon className="w-5 h-5 mr-2" />
          Select Photos
        </Button>
        
        <div className="mt-6 flex items-center justify-center gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            JPG, PNG supported
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            AI-powered processing
          </div>
        </div>
      </div>
    </div>
  );
}