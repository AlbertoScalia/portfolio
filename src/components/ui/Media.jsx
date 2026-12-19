import { useState, useCallback } from 'react'
import config from '../../utils/site'
export default function Media({
  file,
  alt,
  sizes = '100vw',
  eager = false,
  fallback = null,
  className = '',
}) {
  const [broken, setBroken] = useState('')
  const source = config.media[file]
  const check = useCallback(
    (node) => {
      if (node?.complete && !node.naturalWidth) setBroken(file)
    },
    [file],
  )
  if (!source || broken === file) return fallback
  return (
    <picture className={className}>
      {source.avif && <source type="image/avif" srcSet={source.avif} sizes={sizes} />}
      <img
        ref={check}
        src={source.src}
        srcSet={source.webp}
        sizes={sizes}
        width={source.width}
        height={source.height}
        alt={alt === '' ? '' : source.alt || alt}
        decoding="async"
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        onError={() => setBroken(file)}
      />
    </picture>
  )
}
