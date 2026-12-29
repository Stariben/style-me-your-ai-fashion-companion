import { useState, useRef } from 'react';
import { Camera, ImagePlus, X, User, Shirt } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { base44 } from '@/api/base44Client';
import { motion, AnimatePresence } from 'framer-motion';
import CameraCapture from './CameraCapture';
import PrivateImg from './PrivateImg';
import { useCamera } from '@/lib/CameraContext';

export default function PhotoUploader({ type, imageUrl, onImageUploaded, onClear }) {
  const [isUploading, setIsUploading] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const galleryInputRef = useRef(null);
  const { setIsCameraOpen } = useCamera();
  const { t } = useLang();

  const isPersonPhoto = type === 'person';
  const Icon = isPersonPhoto ? User : Shirt;
  const label = isPersonPhoto ? t('yourPhoto') : t('outfitPhoto');
  const hint = isPersonPhoto ? t('uploadSelfie') : t('uploadOutfit');

  const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];
  const MAX_SIZE_MB = 10;

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';

    if (!ALLOWED_TYPES.includes(file.type)) {
      alert(t('photoFormatError'));
      return;
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      alert(t('photoSizeError', MAX_SIZE_MB));
      return;
    }

    await uploadFile(file);
  };

  const uploadFile = async (file) => {
    setIsUploading(true);
    try {
      const { data } = await base44.functions.invoke('privateFiles', { file });
      onImageUploaded(data.file_uri);
    } catch {
      alert(t('photoFormatError'));
    } finally {
      setIsUploading(false);
    }
  };

  const openCamera = () => { setShowCamera(true); setIsCameraOpen(true); };
  const closeCamera = () => { setShowCamera(false); setIsCameraOpen(false); };

  const handleCameraCapture = async (file) => {
    closeCamera();
    await uploadFile(file);
  };

  const handleGalleryClick = () => {
    galleryInputRef.current?.click();
  };

  return (
    <div className="flex-1 flex flex-col">
      <AnimatePresence>
        {showCamera && (
          <CameraCapture
            facingMode={isPersonPhoto ? 'user' : 'environment'}
            onCapture={handleCameraCapture}
            onClose={closeCamera}
          />
        )}
      </AnimatePresence>
      <p className="text-sm font-semibold text-foreground mb-1">{label}</p>
      <p className="text-xs text-muted-foreground mb-3 min-h-[2.5rem] leading-tight">{hint}</p>

      <AnimatePresence mode="wait">
        {imageUrl ? (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative aspect-[3/4] overflow-hidden rounded-[20px] border border-white/12 bg-white/[0.04]"
          >
            <PrivateImg
              src={imageUrl}
              alt={label}
              className="w-full h-full object-cover"
            />
            <button
              onClick={onClear}
              className="absolute top-2 right-2 h-8 w-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="upload"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex aspect-[3/4] w-full flex-col items-center justify-center gap-4 rounded-[20px] border border-dashed border-white/15 bg-gradient-to-b from-white/[0.05] to-white/[0.015] p-3.5 transition-colors hover:border-white/25"
          >
            {isUploading ? (
              <div className="w-8 h-8 border-3 border-muted-foreground/30 border-t-primary rounded-full animate-spin" />
            ) : (
              <>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.05] shadow-[0_0_28px_-6px_rgba(140,66,215,0.55)]">
                  <Icon className="h-6 w-6 text-muted-foreground" />
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <button
                    onClick={openCamera}
                    className="flex h-9 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-aurora-pink text-[13px] font-semibold text-white shadow-[0_10px_24px_-14px_rgba(140,66,215,0.95)] transition-opacity hover:brightness-110 active:opacity-80"
                  >
                    <Camera className="h-4 w-4" />
                    {t('takePhoto')}
                  </button>
                  <button
                    onClick={handleGalleryClick}
                    className="flex h-9 w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] text-[13px] font-semibold text-foreground transition-colors hover:bg-white/10 active:opacity-80"
                  >
                    <ImagePlus className="h-4 w-4" />
                    {t('gallery')}
                  </button>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gallery input — no capture attribute so it opens the photo library */}
      <input
        ref={galleryInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  );
}