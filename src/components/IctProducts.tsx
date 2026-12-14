import { Link } from 'react-router-dom'

import Arrow from '@/components/Arrow'
import { SurfaceBand } from '@/components/SurfaceBand'

const CATALOG = 'https://identiti.sa/Products'

const range = [
  {
    id: 'hardware',
    title: 'Hardware, Devices & IT Infrastructure',
    copy: 'Business computing devices, professional workstations, enterprise servers, storage, networking equipment and data center infrastructure, supplied and supported across your organization\'s technology requirements.',
  },
  {
    id: 'printing',
    title: 'Printing, Imaging & Data Capture',
    copy: 'Business printers, multifunction devices, document scanners, large-format printing, barcode and label printers, and mobile data capture equipment for organizations that depend on reliable document and data workflows.',
  },
  {
    id: 'software',
    title: 'Software, Cloud & Licensing',
    copy: 'Productivity and collaboration platforms, operating systems, cloud subscriptions, cybersecurity software, backup solutions, virtualization tools and business applications licensed and managed through Identiti ICT\'s verified vendor relationships.',
  },
]

/** The product range on every ICT page, with the catalog on identiti.sa. */
export default function IctProducts({ current }: { current?: string }) {
  return (
    <SurfaceBand tone="paper" className="ict-products-band">
      <section className="ict-products" aria-labelledby="ict-products-title">
        <div className="ict-products-copy">
          <h2 id="ict-products-title">The Right Technology. From the Right Partners.</h2>
          <p>
            Identiti ICT supports enterprise technology procurement and deployment, supplying hardware, devices, printing and imaging equipment, and software from established global technology brands.
          </p>
          <a
            className="button button-primary"
            href={CATALOG}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Products <Arrow />
          </a>
        </div>
        <ul className="ict-products-range">
          {range.map((item) => (
            <li key={item.id}>
              <Link
                to={`/what-we-do/ict/${item.id}`}
                aria-current={current === item.id ? 'page' : undefined}
              >
                <span>{item.title}</span>
                <small>{item.copy}</small>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </SurfaceBand>
  )
}
