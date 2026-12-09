const subject = "Portfolio inquiry";

export const recipientEmail = "xuanxian2001@gmail.com";

export const contactEmailHref = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}`;

export const webmailLinks = [
  {
    name: "Gmail",
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${recipientEmail}&su=${encodeURIComponent(subject)}`,
  },
  {
    name: "Outlook",
    href: `https://outlook.office.com/mail/deeplink/compose?to=${recipientEmail}&subject=${encodeURIComponent(subject)}`,
  },
];

export const githubUrl = "https://github.com/wilsoncxx";

export const linkedinUrl = "https://www.linkedin.com/in/wilsoncxx";

export const resumeHref = `${import.meta.env.BASE_URL}ChoXuanXian_SoftwareEngineer_Resume.pdf`;

export const phoneNumbers = [
  {
    country: "Singapore",
    label: "+65 8087 4152",
    href: "tel:+6580874152",
    whatsapp: "https://wa.me/6580874152",
  },
  {
    country: "Malaysia",
    label: "+60 11-5508 6875",
    href: "tel:+601155086875",
  },
];
