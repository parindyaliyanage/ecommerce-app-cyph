import Image from "next/image";
import Link from "next/link";
import { FacebookIcon, GithubIcon, InstagramIcon, TwitterIcon } from "@/components/icons";
import NewsletterBanner from "./NewsletterBanner";

// Static footer content from the design. These pages are not part of the project, so the links have no target yet.
const footerColumns = [
  { title: "Company", links: ["About", "Features", "Works", "Career"] },
  { title: "Help", links: ["Customer Support", "Delivery Details", "Terms & Conditions", "Privacy Policy"] },
  { title: "FAQ", links: ["Account", "Manage Deliveries", "Orders", "Payments"] },
  { title: "Resources", links: ["Free eBooks", "Development Tutorial", "How to - Blog", "Youtube Playlist"] },
];

const socialLinks = [
  { label: "Twitter", Icon: TwitterIcon },
  { label: "Facebook", Icon: FacebookIcon },
  { label: "Instagram", Icon: InstagramIcon },
  { label: "GitHub", Icon: GithubIcon },
];

const paymentMethods = [
  { label: "Visa", image: "visa" },
  { label: "Mastercard", image: "mastercard" },
  { label: "PayPal", image: "paypal" },
  { label: "Apple Pay", image: "apple-pay" },
  { label: "Google Pay", image: "google-pay" },
];

export default function Footer() {
  return (
    <footer className="mt-12 lg:mt-20">
      {/* The newsletter box sits half over the page and half over the grey footer */}
      <div className="bg-[linear-gradient(to_bottom,white_50%,var(--color-surface)_50%)]">
        <div className="page-container">
          <NewsletterBanner />
        </div>
      </div>

      <div className="bg-surface pt-12 pb-20 lg:pb-24">
        <div className="page-container">
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 border-b border-line pb-10 lg:grid-cols-[2fr_repeat(4,1fr)] lg:gap-x-10 lg:pb-12">
            <div className="col-span-2 lg:col-span-1">
              <Link href="/" className="font-display text-[28px] leading-none lg:text-[32px]">
                SHOP.CO
              </Link>
              <p className="mt-4 max-w-[250px] text-sm text-muted lg:mt-6">
                We have clothes that suits your style and which you&apos;re proud to wear. From women to men.
              </p>
              <ul className="mt-5 flex gap-3 lg:mt-9">
                {socialLinks.map(({ label, Icon }) => (
                  <li key={label}>
                    <a
                      href="#"
                      aria-label={label}
                      className="flex size-7 items-center justify-center rounded-full border border-line bg-white hover:bg-black hover:text-white"
                    >
                      <Icon width={14} height={14} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="font-medium tracking-[3px] uppercase">{column.title}</h3>
                <ul className="mt-4 space-y-3 text-sm text-muted lg:mt-6 lg:space-y-4 lg:text-base">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="hover:text-black">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center gap-4 pt-5 text-sm text-muted sm:flex-row sm:justify-between">
            <p>Shop.co © 2000-2023, All Rights Reserved</p>
            {/* The badge images already include their white box and shadow */}
            <ul className="flex flex-wrap justify-center">
              {paymentMethods.map((method) => (
                <li key={method.label}>
                  <Image src={`/images/payments/${method.image}.png`} alt={method.label} width={65} height={49} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
