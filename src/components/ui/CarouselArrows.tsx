type CarouselArrowsProps = {
  onPrevious: () => void
  onNext: () => void
  previousLabel: string
  nextLabel: string
}

// Los SVG de Figma van como máscara: así el hover puede recolorearlos sin tocar el archivo.
const ICONS = {
  previous: 'mask-[url(/icons/arrow-left.svg)]',
  next: 'mask-[url(/icons/arrow-right.svg)]',
}

const button =
  'grid size-11 cursor-pointer place-items-center rounded-full border border-pine text-ink transition-colors duration-[250ms] hover:bg-pine hover:text-paper focus-visible:outline-pine md:size-12'

export function CarouselArrows(props: CarouselArrowsProps) {
  const arrows = [
    { icon: ICONS.previous, label: props.previousLabel, onClick: props.onPrevious },
    { icon: ICONS.next, label: props.nextLabel, onClick: props.onNext },
  ]

  return (
    <div className="flex shrink-0 gap-3">
      {arrows.map(({ icon, label, onClick }) => (
        <button key={label} type="button" aria-label={label} onClick={onClick} className={button}>
          <span aria-hidden className={`size-4.5 bg-current mask-center mask-no-repeat ${icon}`} />
        </button>
      ))}
    </div>
  )
}
