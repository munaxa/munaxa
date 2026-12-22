/* eslint-disable @next/next/no-img-element -- static brand files served as they are; the Worker has no image optimiser binding. */
import type { BrandedProductId } from '@munaxa/ui';
import Link from 'next/link';
import { productRoutes } from '@/lib/products';
import { site } from '@/lib/site';

export interface Link {
  label: string;
  href: string;
}

export const productNames: Record<BrandedProductId, string> = {
  work: 'Munaxa Work',
  school: 'Munaxa School',
  docs: 'Munaxa Docs',
};

/** Work first: the order the home page and every menu use. */
export const productOrder: BrandedProductId[] = ['work', 'school', 'docs'];

const lockupHeight: Record<BrandedProductId, number> = { work: 326, school: 327, docs: 341 };

// School shows its own colour, abyssal teal #063F47 (owner, 22 Dec 2026), not the platform's lighter
// on-dark teal: public/brand/school-lockup-on-dark.png is the platform lockup with the mark recoloured.
const lockupSrc: Record<BrandedProductId, string> = {
  work: '/branding/work/logos/horizontal-lockup-on-dark.png',
  school: '/brand/school-lockup-on-dark.png',
  docs: '/branding/docs/logos/horizontal-lockup-on-dark.png',
};

/** The application's own logo mark on a small white tile, used wherever a product is listed. */
export function AppIcon({ product, size = 20 }: { product: BrandedProductId; size?: number }) {
  return (
    <span className="appicon" style={{ width: size, height: size }} aria-hidden="true">
      <img src={`/branding/${product}/logos/symbol.png`} alt="" width={size} height={size} />
    </span>
  );
}

export function ProductLockup({
  product,
  height,
  className,
}: {
  product: BrandedProductId;
  height: number;
  className?: string;
}) {
  return (
    <img
      src={lockupSrc[product]}
      alt={productNames[product]}
      width={Math.round((1600 / lockupHeight[product]) * height)}
      height={height}
      className={className}
    />
  );
}

function MenuIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

/** The phone menu: a disclosure, so it works without any script. */
function PhoneMenu({ links }: { links: Link[] }) {
  return (
    <details className="menu">
      <summary className="glass" aria-label="Menu">
        <MenuIcon />
      </summary>
      <nav className="panel" aria-label="Menu">
        {links.map((l) => (
          <a key={l.href + l.label} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
    </details>
  );
}

const companyLinks: Link[] = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

/** The Munaxa mark and name: the home link at the top left of every page. */
function MunaxaBrand() {
  return (
    <Link href="/" className="brand" aria-label="Munaxa home">
      <img
        src="/branding/group/logos/symbol.png"
        alt=""
        width={28}
        height={28}
        style={{ filter: 'brightness(0) invert(1)' }}
      />
      <span className="d" style={{ fontWeight: 700, fontSize: 21 }}>
        munaxa
      </span>
    </Link>
  );
}

/** The header of the home page, About, Contact and the legal pages. */
export function HubHeader() {
  const products = productOrder.map((p) => ({ label: productNames[p], href: productRoutes[p] }));
  return (
    <header className="hd">
      <div className="w">
        <MunaxaBrand />
        <nav className="nav" aria-label="Main">
          {[...products, companyLinks[0]!].map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hd-end">
          <a className="btn white btn-sm hide-sm" href="/contact">
            Contact us
          </a>
          <PhoneMenu links={[...products, ...companyLinks]} />
        </div>
      </div>
    </header>
  );
}

/** A product page's own header: only that product, with the others as small links. */
export function ProductHeader({
  product,
  links,
  cta,
}: {
  product: BrandedProductId;
  links: Link[];
  cta: Link;
}) {
  const others = productOrder.filter((p) => p !== product);
  return (
    <header className="hd">
      <div className="w">
        {/* Top left is always Munaxa itself, the way home from every page (owner, 21 Dec); the
            product's own name and logo sit in the page banner instead. */}
        <MunaxaBrand />
        <nav className="nav" aria-label={productNames[product]}>
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hd-end">
          <span className="other">
            Also from Munaxa:
            {others.map((p) => (
              <a key={p} href={productRoutes[p]} className={`chip p-${p}`}>
                <AppIcon product={p} size={18} />
                {productNames[p].replace('Munaxa ', '')}
              </a>
            ))}
          </span>
          <a className="btn white btn-sm hide-sm" href={cta.href}>
            {cta.label}
          </a>
          <PhoneMenu
            links={[
              ...links,
              cta,
              ...others.map((p) => ({ label: productNames[p], href: productRoutes[p] })),
              { label: 'Munaxa home', href: '/' },
            ]}
          />
        </div>
      </div>
    </header>
  );
}

export function Footer({ product }: { product?: BrandedProductId }) {
  const listed = product ? productOrder.filter((p) => p !== product) : productOrder;
  return (
    <footer className="foot">
      <div className="w">
        <div>
          <Link href="/" className="d" style={{ fontWeight: 700, fontSize: 19, color: 'white' }}>
            munaxa
          </Link>
          <span style={{ maxWidth: 340, lineHeight: 1.6, marginTop: 8 }}>
            Three separate products on one security platform.
          </span>
        </div>
        <div>
          <b>{product ? 'Other Munaxa products' : 'Products'}</b>
          {listed.map((p) => (
            <a key={p} href={productRoutes[p]}>
              {productNames[p]}
            </a>
          ))}
        </div>
        <div>
          <b>Company</b>
          <a href="/about">About</a>
          <Link href="/#security">Security</Link>
          <a href="/contact">Contact</a>
        </div>
        <div>
          <b>Talk to us</b>
          <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
          <span>Amman</span>
          <span>Sunday to Thursday</span>
        </div>
        <div className="legal">
          <span>
            © {new Date().getFullYear()} {site.legalName}
          </span>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/delete-account">Delete your account</a>
        </div>
      </div>
    </footer>
  );
}

/** A phone frame around an app screenshot. */
export function Phone({
  src,
  alt,
  className,
  priority,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`phone${className ? ` ${className}` : ''}`}>
      <img src={src} alt={alt} width={640} height={1300} loading={priority ? 'eager' : 'lazy'} />
    </div>
  );
}
