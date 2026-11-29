import { ArrowUpRight } from "lucide-react";
import { Button } from "prism";
import { links, site } from "../data/site";
import { useLang } from "../lib/i18n";
import type { Copy } from "../data/copy";
import { Hashtag } from "trazo-stickers";
import axolote from "../assets/images/axolote.png";
import ruinas from "../assets/images/footer-ruinas.webp";

function FooterColumn({ col }: { col: Copy["footer"]["cols"][number] }) {
  return (
    <div className="footer-col">
      <span className="footer-head">{col.head}</span>
      {col.links.map((link) => (
        <a
          key={link.label}
          href={link.href === "DISCORD" ? links.discord : link.href}
          target={link.external ? "_blank" : undefined}
          rel={link.external ? "noreferrer" : undefined}
          className="footer-link"
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}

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
          <div className="footer-giant">
            <h2 className="footer-giant-title">
              {f.title[0]}
              <br />
              {f.title[1]}
            </h2>
            <Button
              href={links.discord}
              external
              size="lg"
              label={f.join}
              icon={ArrowUpRight}
              iconPosition="end"
            />
          </div>

          <div className="footer-grid">
            <div className="footer-brand">
              <img
                src={axolote}
                alt=""
                width={40}
                height={40}
                className="footer-axolote"
                loading="lazy"
                decoding="async"
              />
              <div className="footer-title">{site.brand}</div>
            </div>
            {f.cols.map((col) => (
              <FooterColumn key={col.head} col={col} />
            ))}
          </div>

          <p className="footer-about">{f.about}</p>

          <hr className="rule footer-rule" />

          <div className="footer-bottom">
            <p className="footer-copy">{c.copyright}</p>
            <p className="footer-meta mono">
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
