import { company } from "../data/company";

export type Enquiry = { name: string; email: string; service: string; message: string };

export const whatsappLink = (text: string) =>
  `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const serviceWhatsappLink = (serviceName: string) =>
  whatsappLink(`Hello Tekzbyte, I'd like to enquire about ${serviceName}.`);

export const generalWhatsappLink = whatsappLink("Hello Tekzbyte, I'd like to make an enquiry.");

export const telLink = `tel:${company.phoneE164}`;

export const enquiryText = ({ name, email, service, message }: Enquiry) =>
  [
    "Hello Tekzbyte, I'd like to make an enquiry.",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Service: ${service}`,
    "",
    message,
  ].join("\n");
