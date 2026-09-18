import { API_URL } from '../../lib/config';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X, Upload, Plus, Crop } from 'lucide-react';
import Cropper from 'react-easy-crop';
import getCroppedImg from '../../lib/cropImage';

interface CreateGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGroupCreated?: (group: any) => void;
}

export default function CreateGroupModal({ isOpen, onClose, onGroupCreated }: CreateGroupModalProps) {
  const [mounted, setMounted] = useState(false);
  const [groupName, setGroupName] = useState('');
  const [category, setCategory] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [inviteFriends, setInviteFriends] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [bannerPreview, setBannerPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [isCropping, setIsCropping] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async () => {
    setError('');
    
    if (!groupName || !category || !shortDescription) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    try {
      let bannerUrl = null;
      if (bannerFile) {
        const formData = new FormData();
        formData.append("file", bannerFile);
        
        const uploadRes = await fetch(`${API_URL}/upload/image`, {
          method: 'POST',
          credentials: 'include',
          body: formData
        });
        
        if (!uploadRes.ok) throw new Error("Failed to upload image");
        
        const { url } = await uploadRes.json();
        bannerUrl = url;
      }

      const res = await fetch(`${API_URL}/groups`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ name: groupName, category, shortDescription, banner: bannerUrl })
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to create group');
      }

      const newGroup = await res.json();
      
      if (onGroupCreated) {
        onGroupCreated(newGroup);
      }
      
      // Reset state and close
      setGroupName('');
      setCategory('');
      setShortDescription('');
      setInviteFriends('');
      setBannerFile(null);
      if (bannerPreview) URL.revokeObjectURL(bannerPreview);
      setBannerPreview(null);
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const validateAndSetImage = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('Image must be less than 10MB');
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setBannerPreview(objectUrl);
    setIsCropping(true);
    setError('');
  };

  const onCropComplete = useCallback((croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const showCroppedImage = useCallback(async () => {
    try {
      if (!bannerPreview || !croppedAreaPixels) return;
      const croppedImageFile = await getCroppedImg(
        bannerPreview,
        croppedAreaPixels,
        0
      );
      if (croppedImageFile) {
        setBannerFile(croppedImageFile);
        setBannerPreview(URL.createObjectURL(croppedImageFile));
        setIsCropping(false);
      }
    } catch (e) {
      console.error(e);
      setError('Failed to crop image');
    }
  }, [croppedAreaPixels, bannerPreview]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) validateAndSetImage(file);
    if (e.target) e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) validateAndSetImage(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const modalContent = (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white dark:bg-gray-900 rounded-xl w-full max-w-md max-h-full shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-800">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Create Group</h2>
          <button 
            onClick={onClose}
            className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {error && (
            <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm rounded-lg">
              {error}
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Group Name <span className="text-red-500">*</span>
            </label>
            <input 
              type="text" 
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              placeholder="Enter group name"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-transparent text-gray-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Category <span className="text-red-500">*</span>
            </label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-transparent text-gray-900 dark:text-white"
            >
              <option value="" disabled>Select a category</option>
              <option value="education">Education</option>
              <option value="technology">Technology</option>
              <option value="entertainment">Entertainment</option>
              <option value="sports">Sports</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Short Description <span className="text-red-500">*</span>
            </label>
            <textarea 
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="Describe your group"
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-transparent text-gray-900 dark:text-white resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Upload Banner
            </label>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileChange} 
            />
            {isCropping && bannerPreview ? (
              <div className="mt-1 border border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden flex flex-col">
                <div className="relative w-full h-64 bg-gray-900">
                  <Cropper
                    image={bannerPreview}
                    crop={crop}
                    zoom={zoom}
                    aspect={820 / 312}
                    onCropChange={setCrop}
                    onCropComplete={onCropComplete}
                    onZoomChange={setZoom}
                  />
                </div>
                <div className="p-3 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
                  <input
                    type="range"
                    value={zoom}
                    min={1}
                    max={3}
                    step={0.1}
                    aria-labelledby="Zoom"
                    onChange={(e) => setZoom(Number(e.target.value))}
                    className="w-1/2"
                  />
                  <div className="flex gap-2">
                    <button onClick={() => { setIsCropping(false); setBannerPreview(null); }} className="px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-300">Cancel</button>
                    <button onClick={showCroppedImage} className="px-3 py-1.5 bg-blue-600 text-white rounded-md text-sm font-medium flex items-center gap-1"><Crop className="w-4 h-4"/> Crop</button>
                  </div>
                </div>
              </div>
            ) : bannerPreview ? (
              <div className="relative mt-1 border border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden group">
                <img src={bannerPreview} alt="Banner Preview" className="w-full h-32 object-cover" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                   <button onClick={() => fileInputRef.current?.click()} className="px-3 py-1.5 bg-white text-gray-900 rounded-md text-sm font-medium">Change</button>
                   <button onClick={() => { setBannerFile(null); setBannerPreview(null); }} className="px-3 py-1.5 bg-red-600 text-white rounded-md text-sm font-medium">Remove</button>
                </div>
              </div>
            ) : (
              <div 
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onClick={() => fileInputRef.current?.click()}
                className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-700 border-dashed rounded-lg hover:border-blue-500 transition-colors cursor-pointer group"
              >
                <div className="space-y-1 text-center">
                  <Upload className="mx-auto h-12 w-12 text-gray-400 group-hover:text-blue-500 transition-colors" />
                  <div className="flex text-sm text-gray-600 dark:text-gray-400">
                    <span className="relative cursor-pointer bg-transparent rounded-md font-medium text-blue-600 hover:text-blue-500">
                      <span>Upload a file</span>
                    </span>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    PNG, JPG, GIF up to 10MB
                  </p>
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Invite Friends
            </label>
            <input 
              type="text" 
              value={inviteFriends}
              onChange={(e) => setInviteFriends(e.target.value)}
              placeholder="Search friends to invite..."
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-transparent text-gray-900 dark:text-white"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 flex justify-end">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg mr-2 transition-colors"
            disabled={loading}
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            disabled={loading || isCropping}
            className="px-6 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors shadow-md shadow-blue-500/20 disabled:opacity-50"
            title={isCropping ? "Please crop the image first" : ""}
          >
            {loading ? 'Creating...' : isCropping ? 'Crop Image First' : 'Submit'}
          </button>
        </div>
      </div>
    </div>
  );

  if (!isOpen || !mounted) return null;

  return createPortal(modalContent, document.body);
}
