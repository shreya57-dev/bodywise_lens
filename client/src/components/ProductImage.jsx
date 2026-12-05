import { useState } from 'react'
import { ImageOff } from 'lucide-react'

export default function ProductImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(src) && !failed

  if (!showImage) {
    return (
      <div className={`image-fallback ${className}`.trim()} role="img" aria-label="No product image available">
        <ImageOff aria-hidden="true" size={28} />
        <span>No product image</span>
      </div>
    )
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
    />
  )
}
