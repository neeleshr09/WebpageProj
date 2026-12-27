import { useState, useEffect } from 'react';

interface PropertyImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function PropertyImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackTitle,
  loading = 'lazy',
}: PropertyImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-light-primary via-light-primary-container to-light-on-surface text-light-surface-container-lowest p-6 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-3xl text-light-inverse-primary mb-2" aria-hidden="true">
          photo_camera
        </span>
        {fallbackLabel && (
          <span className="font-label text-label-sm uppercase tracking-wider text-light-inverse-primary">
            {fallbackLabel}
          </span>
        )}
        {fallbackTitle && (
          <span className="font-headline text-title-md text-light-surface-container-lowest mt-1 max-w-xs line-clamp-2">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
