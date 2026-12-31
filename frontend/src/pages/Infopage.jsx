
import { Link, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Truck,
  RefreshCcw,
  HelpCircle,
  Mail,
  Store,
  Tag,
  LayoutGrid,
} from "lucide-react";

const pageContent = {
  "/categories": {
    title: "Explore Categories",
    subtitle: "Find products by browsing different categories.",
    icon: LayoutGrid,
    description:
      "Explore the different product categories available on 3Bx Shopping.",
    sections: [
      {
        title: "Fashion and Clothes",
        text: "Discover clothing and fashion products from student suppliers.",
      },
      {
        title: "Shoes",
        text: "Explore footwear and related products.",
      },
      {
        title: "Cosmetics",
        text: "Discover cosmetics and personal care products.",
      },
      {
        title: "Foods and Materials",
        text: "Explore food products and other useful materials.",
      },
    ],
  },

  "/stores": {
    title: "Student Stores",
    subtitle: "Discover suppliers and their products.",
    icon: Store,
    description:
      "3Bx Shopping connects student suppliers with customers through one marketplace.",
    sections: [
      {
        title: "Discover Suppliers",
        text: "Explore products offered by participating student suppliers.",
      },
      {
        title: "Become a Supplier",
        text: "Create an account and start preparing your product listings.",
      },
    ],
  },

  "/offers": {
    title: "Special Offers",
    subtitle: "Discover available deals on 3Bx Shopping.",
    icon: Tag,
    description:
      "Find promotions and special offers published by participating suppliers.",
    sections: [
      {
        title: "Supplier Promotions",
        text: "Check individual product listings for current promotional information.",
      },
      {
        title: "Stay Updated",
        text: "Visit the marketplace regularly to discover new offers.",
      },
    ],
  },

  "/contact": {
    title: "Contact Us",
    subtitle: "We welcome your questions and feedback.",
    icon: Mail,
    description:
      "Have questions about 3Bx Shopping, supplier registration, or the marketplace?",
    sections: [
      {
        title: "Telegram",
        text: "You can reach the 3Bx community through our Telegram channel.",
        link: "https://t.me/bekam_solution",
        linkLabel: "Visit Telegram",
      },
      {
        title: "Email",
        text: "Our official customer support email will be published here.",
      },
    ],
  },

  "/help": {
    title: "Help Center",
    subtitle: "Find answers to common marketplace questions.",
    icon: HelpCircle,
    description:
      "Here is some initial guidance for using 3Bx Shopping.",
    sections: [
      {
        title: "How do I find products?",
        text: "Visit the Products page to browse available listings.",
      },
      {
        title: "How do I become a supplier?",
        text: "Select Become a Supplier and create a supplier account.",
      },
      {
        title: "How do I contact a seller?",
        text: "Check the contact information provided on the relevant product listing.",
      },
    ],
  },

  "/shipping": {
    title: "Shipping Information",
    subtitle: "Understand how product delivery is arranged.",
    icon: Truck,
    description:
      "3Bx Shopping is developing its delivery and collection arrangements.",
    sections: [
      {
        title: "Delivery Arrangements",
        text: "Delivery availability, fees, and estimated delivery times must be confirmed with the relevant seller before an order is finalized.",
      },
      {
        title: "Product Collection",
        text: "Where applicable, buyers and sellers can agree on a suitable collection arrangement.",
      },
    ],
  },

  "/returns": {
    title: "Returns & Refunds",
    subtitle: "Information about product returns and refunds.",
    icon: RefreshCcw,
    description:
      "Return and refund arrangements are being established for the 3Bx Shopping marketplace.",
    sections: [
      {
        title: "Before Purchasing",
        text: "Confirm the product condition, description, price, and return arrangements with the seller before completing a purchase.",
      },
      {
        title: "Return Requests",
        text: "Contact the relevant seller to discuss a product issue. A formal marketplace-wide return and refund policy will be published before launch.",
      },
    ],
  },

  "/privacy": {
    title: "Privacy Policy",
    subtitle: "Your information deserves responsible handling.",
    icon: ShieldCheck,
    description:
      "This is an initial privacy information page. The complete policy must be finalized before collecting real customer information.",
    sections: [
      {
        title: "Information Collection",
        text: "The planned marketplace may collect account information, contact details, and information needed to provide its services.",
      },
      {
        title: "Information Usage",
        text: "Information should only be used for clearly explained marketplace purposes, such as account management and order communication.",
      },
      {
        title: "Information Protection",
        text: "3Bx must implement appropriate security measures to protect user information and prevent unauthorized access.",
      },
      {
        title: "Your Privacy Rights",
        text: "The final policy will explain how users can access, correct, or request deletion of their personal information.",
      },
    ],
  },
};

function InfoPage() {
  const location = useLocation();
  const page = pageContent[location.pathname];

  if (!page) {
    return null;
  }

  const PageIcon = page.icon;

  return (
    <section className="min-h-[65vh] bg-slate-50 px-4 py-16 dark:bg-slate-900">
      <div className="mx-auto max-w-4xl">

        {/* BACK LINK */}
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-yellow-600"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        {/* PAGE HEADER */}
        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10 dark:border-slate-700 dark:bg-slate-800">

          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-yellow-100 text-yellow-700">
            <PageIcon size={28} />
          </div>

          <h1 className="mt-6 text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
            {page.title}
          </h1>

          <p className="mt-3 text-lg text-slate-500 dark:text-slate-400">
            {page.subtitle}
          </p>

          <p className="mt-6 leading-8 text-slate-600 dark:text-slate-300">
            {page.description}
          </p>

          {/* PAGE CONTENT */}
          <div className="mt-9 space-y-5">

            {page.sections.map((section, index) => (
              <div
                key={section.title}
                className="rounded-xl border border-slate-200 p-5 dark:border-slate-700"
              >
                <h2 className="font-bold text-slate-900 dark:text-white">
                  {section.title}
                </h2>

                <p className="mt-2 text-sm leading-7 text-slate-500 dark:text-slate-400">
                  {section.text}
                </p>

                {section.link && (
                  <a
                    href={section.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-yellow-600 hover:text-yellow-700"
                  >
                    {section.linkLabel}
                    <ArrowRight size={16} />
                  </a>
                )}
              </div>
            ))}

          </div>

          {/* BOTTOM ACTION */}
          <div className="mt-9 border-t border-slate-200 pt-7 dark:border-slate-700">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-yellow-600 px-6 py-3 font-bold text-white transition hover:bg-yellow-700"
            >
              Explore Products
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}

export default InfoPage;
