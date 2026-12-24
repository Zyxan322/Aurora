export type Leader = {
  name: string;
  title: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imagePosition: string;
  imageScale: number;
  alt: string;
  message: string[];
};

export const LEADERSHIP: Leader[] = [
  {
    name: "Zahoor",
    title: "Founder & Chairman",
    image: "/images/leadership/chairman.jpg",
    imageWidth: 700,
    imageHeight: 900,
    imagePosition: "60% 20%",
    imageScale: 1,
    alt: "Zahoor, Founder and Chairman of GST International",
    message: [
      "When I established GST International in 2000, my vision was to create a company that stands on trust, quality, and integrity.",
      "Over the years, our journey has been defined by hard work, resilience, and dedication to excellence. From modest beginnings, we have expanded into a diversified organization serving clients across the Kingdom with engineering and construction expertise.",
      "I take great pride in the growth we have achieved and the reputation we have built.",
    ],
  },
  {
    name: "Asif Mehmood",
    title: "Chief Executive Officer",
    image: "/images/leadership/ceo.jpg",
    imageWidth: 896,
    imageHeight: 1195,
    imagePosition: "50% 25%",
    imageScale: 1.42,
    alt: "Asif Mehmood, Chief Executive Officer of GST International",
    message: [
      "It is my privilege to lead GST International, a company that has grown from humble beginnings into a trusted name in engineering, construction, and industrial solutions.",
      "Our success is built on strong teamwork, uncompromising quality, and the trust we have earned from our clients and partners.",
      "We believe in sustainable growth, modern technologies, and international standards to ensure our projects set new benchmarks for excellence.",
    ],
  },
  {
    name: "Asad Mehmood",
    title: "Chief Financial Officer",
    image: "/images/leadership/cfo.jpg",
    imageWidth: 992,
    imageHeight: 970,
    imagePosition: "50% 25%",
    imageScale: 1.35,
    alt: "Asad Mehmood, Chief Financial Officer of GST International",
    message: [
      "At GST International, financial strength is the backbone of sustainable growth and operational excellence.",
      "My responsibility is to ensure transparency, accountability, and disciplined financial planning across every project.",
      "With integrity and responsibility as our foundation, we build long-term partnerships and industry trust.",
      "I am confident that GST International will continue to grow through financial discipline and shared success.",
    ],
  },
];
