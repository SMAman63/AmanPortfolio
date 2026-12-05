export function AmanShaikhWordmark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 1280 256"
      {...props}
    >
      <text
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        fontSize="160"
        fontWeight="700"
        letterSpacing="0.04em"
        fill="currentColor"
        fontFamily="sans-serif"
      >
        AmanShaikh
      </text>
    </svg>
  )
}

export function getWordmarkSVG(color: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 1280 256"><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="160" font-weight="700" letter-spacing="0.04em" fill="${color}" font-family="sans-serif">AmanShaikh</text></svg>`
}
