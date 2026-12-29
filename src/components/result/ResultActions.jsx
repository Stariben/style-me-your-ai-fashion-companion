import LookExport from './LookExport';
import SavePhotoButton from './SavePhotoButton';
import WardrobeControls from './WardrobeControls';
import PhotoTips from './PhotoTips';

export default function ResultActions({ generatedImage, personImage, recordId, favorite, occasion }) {
  return (
    <div className="mb-5 space-y-2">
      {generatedImage && <LookExport image={generatedImage} />}
      {recordId && <WardrobeControls recordId={recordId} initialFavorite={favorite} initialOccasion={occasion} />}
      {personImage && <SavePhotoButton personImage={personImage} />}
      <PhotoTips />
    </div>
  );
}