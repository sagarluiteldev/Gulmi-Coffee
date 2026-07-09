import { Mail, Phone } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { socialLinks } from "@/data/site";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

const Facebook = ({ size = 24, ...props }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Instagram = ({ size = 24, ...props }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Youtube = ({ size = 24, ...props }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <polygon points="10 15 15 12 10 9" />
  </svg>
);

const Linkedin = ({ size = 24, ...props }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const quickLinks = ["Brand History", "Our Team", "Our Philosophy", "Blog", "Contact", "FAQ", "Shipping"];
const shopLinks = ["Origin", "Taste", "Processing", "Varietal", "Brand"];

const socialIcon = {
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
  linkedin: Linkedin,
};

export function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <BrandMark compact />
          <p>
            Hill-grown specialty coffee from Gulmi, roasted for buyers who care
            about traceability, sweetness, and Nepal&apos;s future in coffee.
          </p>
        </div>

        <div className="footer-column">
          <h2>Quick Links</h2>
          {quickLinks.map((link) => (
            <a key={link} href="#top">
              {link}
            </a>
          ))}
        </div>

        <div className="footer-column">
          <h2>Shop</h2>
          {shopLinks.map((link) => (
            <a key={link} href="#new">
              {link}
            </a>
          ))}
        </div>

        <div className="footer-column footer-column--social">
          <h2>Follow Us</h2>
          <div className="social-list">
            {socialLinks.map((item) => {
              const Icon = socialIcon[item.icon];
              return (
                <a key={item.label} href={item.href} aria-label={item.label}>
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
          <div className="footer-contact">
            <h2>Have A Question?</h2>
            <a href="mailto:hello@gulmicoffee.com">
              <Mail size={15} />
              hello@gulmicoffee.com
            </a>
            <a href="tel:+9779800000000">
              <Phone size={15} />
              +977 980 000 0000
            </a>
          </div>
        </div>

        <div className="footer-column footer-column--newsletter">
          <h2>Newsletter</h2>
          <NewsletterForm />
          <div className="policy-links">
            <a href="#top">Conditions of Use</a>
            <a href="#top">Privacy Policy</a>
            <a href="#top">Cookie Policy</a>
          </div>
        </div>
      </div>
      <p className="site-footer__copyright">
        © 2026 Gulmi Coffee. All Rights Reserved.
      </p>
    </footer>
  );
}
