interface BlobProps {
  color: string
  size?: number
  top?: string
  left?: string
  right?: string
  bottom?: string
  opacity?: number
  shapeIndex?: number
  blur?: number
}

const shapes = [
  '60% 40% 30% 70% / 60% 30% 70% 40%',
  '30% 70% 70% 30% / 30% 30% 70% 70%',
  '50% 50% 30% 70% / 60% 40% 60% 40%',
  '70% 30% 50% 50% / 40% 60% 40% 60%',
]

export default function Blob({
  color,
  size = 500,
  top,
  left,
  right,
  bottom,
  opacity = 0.18,
  shapeIndex = 0,
  blur = 80,
}: BlobProps) {
  return (
    <div
      aria-hidden
      style={{
        position: 'absolute',
        width: size,
        height: size,
        top,
        left,
        right,
        bottom,
        background: color,
        borderRadius: shapes[shapeIndex % shapes.length],
        opacity,
        filter: `blur(${blur}px)`,
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  )
}
