import React from 'react';
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";

export default function ProcessingStatus({ files, progress }) {
  const completedCount = progress.filter(p => p === 100).length;
  const errorCount = progress.filter(p => p === -1).length;
  const overallProgress = Math.round((progress.reduce((sum, p) => sum + Math.max(0, p), 0) / (files.length * 100)) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Overall Progress */}
      <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
            Processing Photos ({completedCount}/{files.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Progress value={overallProgress} className="h-3" />
            <div className="flex justify-between text-sm text-slate-600">
              <span>{overallProgress}% Complete</span>
              <span>{files.length - completedCount - errorCount} Remaining</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Individual Photo Progress */}
      <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60">
        <CardHeader>
          <CardTitle>Processing Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {files.map((fileItem, index) => (
              <div key={fileItem.id} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-100">
                  <img
                    src={fileItem.preview}
                    alt={fileItem.file.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-slate-900 truncate">
                    {fileItem.file.name}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    {progress[index] === 100 ? (
                      <>
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-sm text-green-600">Completed</span>
                      </>
                    ) : progress[index] === -1 ? (
                      <>
                        <AlertCircle className="w-4 h-4 text-red-500" />
                        <span className="text-sm text-red-600">Error</span>
                      </>
                    ) : (
                      <>
                        <Progress value={progress[index]} className="flex-1 h-2" />
                        <span className="text-sm text-slate-500 min-w-12">
                          {progress[index]}%
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}