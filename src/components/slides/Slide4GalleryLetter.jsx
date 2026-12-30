import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Gift, X } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../../config/birthdayData';
import { closeDialogSmoothly } from '../../utils/dialogTransition';

export default function Slide4GalleryLetter({ onNext }) {
  const { eyebrow, title, letter, subNote, galleryPhotos, nextLabel } = BIRTHDAY_CONFIG.slide4;
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const lightboxRef = useRef(null);

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    if (selectedPhoto && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedPhoto]);

  const closeLightbox = async () => {
    const dialog = lightboxRef.current;
    if (dialog) await closeDialogSmoothly(dialog);
    setSelectedPhoto(null);
  };

  return (
    <section className="glass-card glass-card--wide" aria-labelledby="slide4-heading">
      <p className="slide-eyebrow">{eyebrow}</p>
      <h1 id="slide4-heading" className="slide-heading">
        {title}
      </h1>

      <div className="gallery-grid" role="list" aria-label="แกลเลอรี่วันเกิดของมิวสิค">
        {galleryPhotos.map((photo) => (
          <button
            key={photo.id}
            id={`gallery-photo-${photo.id}`}
            type="button"
            role="listitem"
            className="gallery-tile"
            onClick={() => setSelectedPhoto(photo)}
            aria-label={`ดูรูป ${photo.caption}`}
          >
            <img
              src={photo.src}
              alt={photo.caption}
              className="gallery-tile__img"
              style={photo.objectPosition ? { objectPosition: photo.objectPosition } : undefined}
            />
            <span className="gallery-tile__label">{photo.caption}</span>
          </button>
        ))}
      </div>

      <blockquote className="birthday-letter-box">{letter}</blockquote>
      <p className="slide-subtitle">{subNote}</p>

      <button
        id="slide4-next-btn"
        type="button"
        className="primary-btn"
        onClick={onNext}
      >
        <Gift size={18} aria-hidden="true" />
        <span>{nextLabel}</span>
        <ArrowRight size={18} aria-hidden="true" />
      </button>

      <dialog
        ref={lightboxRef}
        id="gallery-lightbox"
        className="lightbox-dialog"
        onCancel={(e) => {
          e.preventDefault();
          closeLightbox();
        }}
        onClick={(e) => {
          if (e.target === lightboxRef.current) closeLightbox();
        }}
      >
        {selectedPhoto && (
          <>
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.caption}
              className="lightbox-dialog__img"
            />
            <div className="lightbox-dialog__footer">
              <p className="lightbox-dialog__caption">{selectedPhoto.caption}</p>
              <button
                id="close-lightbox-btn"
                type="button"
                className="secondary-btn"
                onClick={closeLightbox}
              >
                <X size={16} aria-hidden="true" />
                <span>ปิด</span>
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
