import { Link } from 'react-router-dom';

const LINKS = [
  'About ReWear',
  'How It Works',
  'Sustainability Pledge',
  'Community Guidelines',
  'Help Center',
  'Privacy Policy',
  'Terms of Service',
];

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-rewear-border bg-[#EAEDEE]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="font-heading text-xl font-extrabold text-rewear-primary">
            ReWear
          </Link>
          <span className="text-rewear-primary/40">•</span>
          <p className="max-w-xs text-sm text-rewear-charcoal/70">
            © 2026 ReWear Inc. Wear More. Waste Less. All rights reserved.
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
          {LINKS.map((label) => (
            <li key={label}>
              <a href="#" className="transition hover:text-rewear-primary">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
