import {
  ShoppingBag,
  Mail,
  MapPin,
  ArrowRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTelegramPlane,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "Facebook",
      icon: <FaFacebookF />,
      link: "https://www.facebook.com/",
    },
    {
      name: "Instagram",
      icon: <FaInstagram />,
      link: "https://www.instagram.com/",
    },
    {
      name: "Telegram",
      icon: <FaTelegramPlane />,
      link: "https://t.me/bekam_solution",
    },
    {
      name: "YouTube",
      icon: <FaYoutube />,
      link: "https://www.youtube.com/",
    },
  ];

  const quickLinks = [
    { name: "Home", link: "/" },
    { name: "Products", link: "/products" },
    { name: "Categories", link: "/categories" },
    { name: "Stores", link: "/stores" },
    { name: "Offers", link: "/offers" },
  ];

  const supportLinks = [
    { name: "Contact Us", link: "/contact" },
    { name: "Help Center", link: "/help" },
    { name: "Shipping Information", link: "/shipping" },
    { name: "Returns & Refunds", link: "/returns" },
    { name: "Privacy Policy", link: "/privacy" },
  ];

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand Section */}
          <div>
            <a href="/" className="mb-5 inline-flex items-center gap-3">
              <ShoppingBag className="h-8 w-8 text-yellow-500" />

              <span className="text-2xl font-bold text-white">
                3Bx <span className="text-yellow-500">Shopping</span>
              </span>
            </a>

            <p className="mb-5 max-w-xs text-sm leading-7 text-slate-400">
              Discover products, connect with trusted sellers, and enjoy a
              convenient shopping experience with 3Bx Shopping.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-lg text-slate-300 transition hover:bg-yellow-500 hover:text-slate-900"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.link}
                    className="text-sm transition hover:text-yellow-500"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Customer Support
            </h3>

            <ul className="space-y-3">
              {supportLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.link}
                    className="text-sm transition hover:text-yellow-500"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Supplier Section */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Become a Supplier
            </h3>

            <p className="mb-5 text-sm leading-7 text-slate-400">
              Grow your business by showcasing your products to customers
              through 3Bx Shopping.
            </p>

            <a
              href="/signup?role=supplier"
              className="inline-flex items-center gap-2 rounded-lg bg-yellow-500 px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-yellow-400"
            >
              Start Selling
              <ArrowRight size={17} />
            </a>

            <div className="mt-6 space-y-3 text-sm text-slate-400">
              <p className="flex items-center gap-2">
                <MapPin size={17} className="text-yellow-500" />
                Ethiopia
              </p>

              <p className="flex items-center gap-2">
                <Mail size={17} className="text-yellow-500" />
                <span>Contact information coming soon</span>
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 border-t border-slate-700" />

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-slate-400">
            © {currentYear} 3Bx Shopping. All rights reserved.
          </p>

          <p className="text-sm text-slate-400">
            Built with purpose by{" "}
            <span className="font-semibold text-yellow-500">
              3Bx
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
