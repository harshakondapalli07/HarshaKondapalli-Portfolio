import { useState } from 'react';
import { Layers, User } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackVariant?: 'media' | 'portrait';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackVariant = 'media',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-surface-elevated via-surface-card to-surface text-on-surface-muted p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-DEFAULT border border-border-subtle bg-surface flex items-center justify-center text-primary">
          {fallbackVariant === 'portrait' ? (
            <User className="w-6 h-6" strokeWidth={1.75} />
          ) : (
            <Layers className="w-6 h-6" strokeWidth={1.75} />
          )}
        </div>
        {fallbackTitle && (
          <span className="font-mono text-mono-xs text-on-surface-muted tracking-wider">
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
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
