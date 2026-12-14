import { BUSINESS, NAV_LINKS, buildWhatsAppUrl } from '../data/business';
import { InstagramIcon, StreetViewIcon, WhatsAppIcon } from './Icons';

export function Footer() {
  const footerWhatsAppHref = buildWhatsAppUrl(
    'Olá, Barbearia Sr. Sena! Gostaria de agendar um horário.'
  );

  return (
    <footer className="border-t border-[#E8E4DC] bg-white pt-14 pb-28 sm:pb-14 dark:border-[#2A3327] dark:bg-[#181E16]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <a href="#inicio" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E8E4DC] bg-white p-1.5 dark:border-[#2A3327]">
                <img
                  src={BUSINESS.logoSrc}
                  alt="Logo Barbearia Sr. Sena"
                  className="h-full w-full rounded-full object-contain"
                  width={36}
                  height={36}
                />
              </span>
              <div>
                <p className="font-display text-lg font-bold text-[#1C2018] dark:text-[#F4F2EC]">
                  {BUSINESS.brandFull}
                </p>
                <p className="text-xs text-[#5A6153] dark:text-[#B4B9AE]">
                  {BUSINESS.owner}
                </p>
              </div>
            </a>

            <p className="mt-4 text-sm leading-relaxed text-[#5A6153] dark:text-[#B4B9AE]">
              {BUSINESS.street} — {BUSINESS.neighborhood}
              <br />
              {BUSINESS.cityState}
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold text-[#1C2018] dark:text-[#F4F2EC]">
              Navegação
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#5A6153] dark:text-[#B4B9AE]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[32px] items-center hover:text-[#1C2018] dark:hover:text-[#F4F2EC] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Schedule & Official Channels */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold text-[#1C2018] dark:text-[#F4F2EC]">
              Horários & Canais
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#5A6153] dark:text-[#B4B9AE] tabular-nums">
              Seg a sex: 09h às 19h
              <br />
              Sábado: 08h às 19h · Domingo: 09h às 12h
            </p>

            <div className="mt-5 flex flex-col gap-2.5 text-sm">
              <a
                href={footerWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 min-h-[36px] font-medium text-[#3F4D30] hover:text-[#313D25] dark:text-[#DDE7D2] dark:hover:text-white transition-colors duration-200"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp {BUSINESS.whatsappDisplay}</span>
              </a>

              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 min-h-[36px] font-medium text-[#5A6153] hover:text-[#1C2018] dark:text-[#B4B9AE] dark:hover:text-[#F4F2EC] transition-colors duration-200"
              >
                <InstagramIcon className="w-4 h-4 shrink-0 text-[#B0925D] dark:text-[#C6A76F]" />
                <span>Instagram {BUSINESS.instagramHandle}</span>
              </a>

              <a
                href={BUSINESS.streetViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 min-h-[36px] font-medium text-[#5A6153] hover:text-[#1C2018] dark:text-[#B4B9AE] dark:hover:text-[#F4F2EC] transition-colors duration-200"
              >
                <StreetViewIcon className="w-4 h-4 shrink-0 text-[#B0925D] dark:text-[#C6A76F]" />
                <span>Tour no Google Street View</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#E8E4DC] dark:border-[#2A3327] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#5A6153] dark:text-[#B4B9AE]">
          <p>
            © {new Date().getFullYear()} {BUSINESS.brandFull}. Todos os direitos
            reservados.
          </p>
          <p>Jardim Jordão, Jaboatão dos Guararapes – PE</p>
        </div>
      </div>
    </footer>
  );
}
