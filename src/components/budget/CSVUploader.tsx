import { useState, useRef } from "react";
import { Upload, FileSpreadsheet, Sparkles, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

interface CSVUploaderProps {
  onUpload: (file: File) => Promise<void>;
  isProcessing: boolean;
  onLoadSample: () => void;
}

export const CSVUploader = ({ onUpload, isProcessing, onLoadSample }: CSVUploaderProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file && file.name.endsWith(".csv")) {
      await onUpload(file);
      setUploadComplete(true);
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await onUpload(file);
      setUploadComplete(true);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative"
    >
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`
          relative overflow-hidden cursor-pointer
          rounded-2xl border-2 border-dashed p-8
          transition-all duration-500 ease-out
          ${isDragging 
            ? "border-primary bg-primary/10 scale-[1.02]" 
            : "border-border/50 hover:border-primary/50 hover:bg-primary/5"
          }
          ${isProcessing ? "pointer-events-none" : ""}
        `}
      >
        {/* Animated background gradient */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-finclarity-accent/20 animate-pulse" />
        </div>

        <input
          ref={inputRef}
          type="file"
          accept=".csv"
          onChange={handleFileSelect}
          className="hidden"
        />

        <div className="relative z-10 flex flex-col items-center gap-4">
          <AnimatePresence mode="wait">
            {isProcessing ? (
              <motion.div
                key="processing"
                initial={{ scale: 0 }}
                animate={{ scale: 1, rotate: 360 }}
                transition={{ duration: 0.5, rotate: { repeat: Infinity, duration: 2 } }}
                className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-finclarity-secondary flex items-center justify-center"
              >
                <Sparkles className="w-8 h-8 text-primary-foreground" />
              </motion.div>
            ) : uploadComplete ? (
              <motion.div
                key="complete"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-16 h-16 rounded-full bg-finclarity-success flex items-center justify-center"
              >
                <Check className="w-8 h-8 text-primary-foreground" />
              </motion.div>
            ) : (
              <motion.div
                key="upload"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`
                  w-16 h-16 rounded-full 
                  ${isDragging ? "bg-primary" : "bg-muted"}
                  flex items-center justify-center transition-colors
                `}
              >
                <Upload className={`w-8 h-8 ${isDragging ? "text-primary-foreground" : "text-muted-foreground"}`} />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="text-center space-y-2">
            <h3 className="text-lg font-semibold text-foreground">
              {isProcessing 
                ? "AI Processing Your Data..." 
                : uploadComplete 
                  ? "Data Processed Successfully!" 
                  : "Drop your CSV file here"
              }
            </h3>
            <p className="text-sm text-muted-foreground">
              {isProcessing 
                ? "Categorizing expenses with machine learning" 
                : "or click to browse • Supports bank exports"
              }
            </p>
          </div>

          {/* Processing animation dots */}
          {isProcessing && (
            <div className="flex gap-2">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.2 }}
                  className="w-2 h-2 rounded-full bg-primary"
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Sample data button */}
      <div className="mt-4 text-center">
        <Button
          variant="ghost"
          size="sm"
          onClick={onLoadSample}
          className="text-muted-foreground hover:text-primary"
        >
          <FileSpreadsheet className="w-4 h-4 mr-2" />
          Load sample data to explore
        </Button>
      </div>
    </motion.div>
  );
};
