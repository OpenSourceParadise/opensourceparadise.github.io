import { site } from '../config/site'
import { asset } from '../lib/asset'

export function Brand() {
  return (
    <a href="#home" className="flex items-center gap-3 font-semibold tracking-tight whitespace-nowrap">
      <img src={asset(site.logo)} alt="" width={40} height={40} className="size-10" />
      {site.name}
    </a>
  )
}
