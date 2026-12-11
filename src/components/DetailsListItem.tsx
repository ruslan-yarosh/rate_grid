type Props = {
  label: string,
  children: React.ReactNode,
}

export const DetailsListItem = ({ label, children }: Props) => {
  return (
    <li className="flex flex-col gap-2 text-sm md:flex-row">
      <span className="font-semibold shrink-0 text-secondary-text md:basis-20">{label}:</span>
      <span className="font-semibold">{children}</span>
    </li>
  )
}