import { ArrowUpRight } from "lucide-react";
import { Button } from "prism";
import { links, site } from "../data/site";
import { useLang } from "../lib/i18n";
import { Hashtag } from "trazo-stickers";
import axolote from "../assets/images/axolote.png";
import ruinas from "../assets/images/footer-ruinas.webp";

export function Footer() {
  const { c } = useLang();
  const f = c.footer;
  return (
    <>
      <div className="container">
        <p className="year-tag" aria-label="#axolotl2k27">
          <Hashtag size={96} color="currentColor" aria-hidden="true" />
          <span>axolotl2k27</span>
        </p>
      </div>
      {/* sempre escuro: o texto fica em cima da foto roxa escurecida nos dois temas */}
      <footer className="footer prism-root" data-theme="dark" id="rodape">
        <img
          src={ruinas}
          alt=""
          width={1600}
          height={900}
          className="footer-bg"
          loading="lazy"
          decoding="async"
        />
        <div className="container">
          <div className="footer-main">
            <a href="#inicio" className="footer-brand">
              <img
                src={axolote}
                alt=""
                width={40}
                height={40}
                className="footer-axolote"
                loading="lazy"
                decoding="async"
              />
              <span>
                <span className="footer-title">{site.brand}</span>
                <span className="footer-tagline mono">{f.tagline}</span>
              </span>
            </a>
            <Button
              href={links.discord}
              external
              label={f.join}
              icon={ArrowUpRight}
              iconPosition="end"
            />
          </div>

          <nav className="footer-links" aria-label="rodapé">
            {f.links.map((link) => (
              <a key={link.href} href={link.href} className="footer-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer-bottom mono">
            <p className="footer-copy">{c.copyright}</p>
            <p className="footer-legal">
              {f.legal.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
              <a href="#inicio" className="footer-top">
                {f.top}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
