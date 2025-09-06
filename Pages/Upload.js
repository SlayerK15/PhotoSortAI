import React, { useState, useCallback, useRef } from "react";
import { Photo } from "@/entities/all";
import { UploadFile, InvokeLLM } from "@/integrations/Core";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Upload as UploadIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";

import UploadZone from "../components/upload/UploadZone";
import UploadList from "../components/upload/UploadList";
import ProcessingStatus from "../components/upload/ProcessingStatus";

export default function Upload() {
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [eventName, setEventName] = useState("");
  const [photographer, setPhotographer] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState([]);
  const fileInputRef = useRef(null);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const droppedFiles = Array.from(e.dataTransfer.files).filter(
      file => file.type.startsWith("image/")
    );

    if (droppedFiles.length > 0) {
      addFiles(droppedFiles);
    }
  }, []);

  const handleFileInput = (e) => {
    const selectedFiles = Array.from(e.target.files).filter(
      file => file.type.startsWith("image/")
    );

    if (selectedFiles.length > 0) {
      addFiles(selectedFiles);
    }
  };

  const addFiles = (newFiles) => {
    const filesWithPreview = newFiles.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      id: Math.random().toString(36).substr(2, 9)
    }));
    
    setFiles(prev => [...prev, ...filesWithPreview]);
    setProcessingProgress(prev => [...prev, ...Array(newFiles.length).fill(0)]);
  };

  const removeFile = (indexToRemove) => {
    setFiles(prev => {
      const file = prev[indexToRemove];
      if (file.preview) {
        URL.revokeObjectURL(file.preview);
      }
      return prev.filter((_, index) => index !== indexToRemove);
    });
    setProcessingProgress(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  const processPhotos = async () => {
    if (files.length === 0 || !eventName.trim()) return;

    setIsProcessing(true);
    const results = [];

    for (let i = 0; i < files.length; i++) {
      const { file } = files[i];
      
      try {
        // Update progress
        setProcessingProgress(prev => {
          const newProgress = [...prev];
          newProgress[i] = 25;
          return newProgress;
        });

        // Upload file
        const { file_url } = await UploadFile({ file });
        
        setProcessingProgress(prev => {
          const newProgress = [...prev];
          newProgress[i] = 50;
          return newProgress;
        });

        // Analyze photo with AI for face detection simulation
        const analysisResult = await InvokeLLM({
          prompt: `Analyze this photo and estimate how many faces are visible. Return only a number between 0 and 20 representing the estimated number of faces detected.`,
          file_urls: [file_url],
          response_json_schema: {
            type: "object",
            properties: {
              faces_detected: { type: "number", minimum: 0, maximum: 20 }
            }
          }
        });

        setProcessingProgress(prev => {
          const newProgress = [...prev];
          newProgress[i] = 75;
          return newProgress;
        });

        // Create photo record
        const photoData = {
          filename: file.name,
          file_url,
          file_size: file.size,
          dimensions: {
            width: 0, // Would be extracted in real implementation
            height: 0
          },
          processing_status: "completed",
          faces_detected: analysisResult?.faces_detected || 0,
          event_name: eventName,
          photographer: photographer || "Unknown",
          tags: [],
          processed_at: new Date().toISOString()
        };

        await Photo.create(photoData);
        results.push(photoData);

        setProcessingProgress(prev => {
          const newProgress = [...prev];
          newProgress[i] = 100;
          return newProgress;
        });

      } catch (error) {
        console.error(`Error processing ${file.name}:`, error);
        setProcessingProgress(prev => {
          const newProgress = [...prev];
          newProgress[i] = -1; // Error state
          return newProgress;
        });
      }
    }

    // Clean up and navigate
    setTimeout(() => {
      files.forEach(({ preview }) => {
        if (preview) URL.revokeObjectURL(preview);
      });
      navigate(createPageUrl("Photos"));
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-8"
        >
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate(createPageUrl("Dashboard"))}
            className="bg-white/80 backdrop-blur-sm"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Upload Photos</h1>
            <p className="text-slate-600 mt-1">Add photos for AI processing and guest matching</p>
          </div>
        </motion.div>

        <div className="space-y-8">
          
          {/* Event Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60">
              <CardHeader>
                <CardTitle>Event Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="eventName">Event Name *</Label>
                  <Input
                    id="eventName"
                    placeholder="e.g., Wedding Reception, Corporate Event"
                    value={eventName}
                    onChange={(e) => setEventName(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="photographer">Photographer</Label>
                  <Input
                    id="photographer"
                    placeholder="Photographer name (optional)"
                    value={photographer}
                    onChange={(e) => setPhotographer(e.target.value)}
                    className="mt-1"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Upload Zone */}
          {!isProcessing && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60">
                <CardContent className="p-0">
                  <div
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                  >
                    <UploadZone 
                      onFileSelect={handleFileInput}
                      dragActive={dragActive}
                      fileInputRef={fileInputRef}
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* File List */}
          {files.length > 0 && !isProcessing && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <UploadList 
                files={files}
                removeFile={removeFile}
              />
            </motion.div>
          )}

          {/* Processing Status */}
          {isProcessing && (
            <ProcessingStatus 
              files={files}
              progress={processingProgress}
            />
          )}

          {/* Actions */}
          {files.length > 0 && !isProcessing && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex justify-end gap-4"
            >
              <Button 
                variant="outline" 
                onClick={() => {
                  files.forEach(({ preview }) => {
                    if (preview) URL.revokeObjectURL(preview);
                  });
                  setFiles([]);
                  setProcessingProgress([]);
                }}
              >
                Clear All
              </Button>
              <Button 
                onClick={processPhotos}
                disabled={!eventName.trim() || files.length === 0}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <UploadIcon className="w-4 h-4 mr-2" />
                Process {files.length} Photos
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}