'use client';

import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, File as FileIcon, X } from 'lucide-react';
import Image from 'next/image';
import { Button } from '../ui/button';

interface FileUploadProps {
  docName: string;
  onFileChange: (docName: string, file: File | null) => void;
}

export function FileUpload({ docName, onFileChange }: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const selectedFile = acceptedFiles[0];
    if (selectedFile) {
      setFile(selectedFile);
      onFileChange(docName, selectedFile);
      if (selectedFile.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreview(reader.result as string);
        };
        reader.readAsDataURL(selectedFile);
      } else {
        setPreview(null);
      }
    }
  }, [onFileChange, docName]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    accept: {
      'image/*': ['.jpeg', '.png', '.jpg'],
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    }
  });

  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFile(null);
    setPreview(null);
    onFileChange(docName, null);
  };

  if (file) {
    return (
      <div className="relative flex items-center p-2 border rounded-md">
        {preview ? (
          <Image src={preview} alt="preview" width={40} height={40} className="rounded-md object-cover h-10 w-10" />
        ) : (
          <FileIcon className="h-10 w-10 text-gray-500" />
        )}
        <div className="ml-3 text-sm">
          <p className="font-medium truncate max-w-[150px]">{file.name}</p>
          <p className="text-muted-foreground">{(file.size / 1024).toFixed(2)} KB</p>
        </div>
        <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-6 w-6" onClick={removeFile}>
          <X className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={`flex flex-col items-center justify-center p-4 border-2 border-dashed rounded-md cursor-pointer transition-colors ${
        isDragActive ? 'border-primary bg-primary/10' : 'border-input hover:border-primary/50'
      }`}
    >
      <input {...getInputProps()} />
      <UploadCloud className="h-8 w-8 text-muted-foreground" />
      <p className="mt-2 text-sm text-center text-muted-foreground">
        {isDragActive ? 'Drop the file here' : 'Drag & drop or click to upload'}
      </p>
    </div>
  );
}
