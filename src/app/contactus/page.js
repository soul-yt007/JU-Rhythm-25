import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const contacts = [
  {
    vertical: "Technical",
    contacts: [
      { name: "Dhruv Tomar", phone: "+91 8630832729" },
      { name: "Garvit Raj Bhati", phone: "+91 8003204877" },
      { name: "Fabian Makhdoomi", phone: "+91 8700110060" },
    ],
  },
  {
    vertical: "Cultural",
    contacts: [
      { name: "Isha Soni", phone: "+91 7296804330" },
      { name: "Chaitanya Mehta", phone: "+91 6377031393" },
      { name: "Devang", phone: "+91 6377031393" },
    ],
  },
  {
    vertical: "Sports",
    contacts: [
      { name: "Akshat Pratap", phone: "+91 9079806429" },
      { name: "Ashish Yadav", phone: "+91 9928432872" },
      { name: "Suhasni", phone: "+91 9929361100" },
    ],
  },
  {
    vertical: "Media",
    contacts: [
      { name: "Daksh Nagar", phone: "+91 9079790744" },
      { name: "Harsh", phone: "+91 9119384811" },
      { name: "Jay Atri", phone: "+91 6375871062" },
    ],
  },
  {
    vertical: "Sponsorship",
    contacts: [
      { name: "Kanishka Choudhary", phone: "+91 9001524255" },
      { name: "Kavya Pareek", phone: "+91 8000962499" },
      { name: "Devansh Verma", phone: "+91 9988893220" },
    ],
  },
  {
    vertical: "Public Relations",
    contacts: [
      { name: "Jaanvi Pareek", phone: "+91 6367573171" },
      { name: "Bhavishya chauhan", phone: "+91 9352565479" },
      { name: "Aadil Khan", phone: "+91 9352565479" },
    ],
  },
];

export default function ContactUs() {
  return (
    <div className="min-h-screen bg-black  relative overflow-hidden">
      <Navbar />
      <div className=" mx-auto mt-20 relative  py-12 px-4 sm:px-6 lg:px-8 w-screen">
        <h1 className="text-5xl font-bold text-center relative  text-white mb-8 font-bigshoulders">
          Contact Us
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10 max-w-4xl mx-auto">
          {contacts.map((vertical, index) => (
            <Card
              key={index}
              className="bg-black backdrop-blur-lg border-gray-700 relative"
            >
              <div className="absolute -inset-1 group bg-gradient-to-r -z-10 from-indigo-500 via-purple-500 to-blue-500 rounded-xl blur opacity-60 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
              <CardHeader className="bg-black rounded-t-2xl">
                <CardTitle className="text-xl text-gray-100">
                  {vertical.vertical} Heads
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10 bg-black rounded-b-2xl">

                {vertical.contacts.map((contact, contactIndex) => (
                  <div
                    key={contactIndex}
                    className={contactIndex > 0 ? "mt-4" : ""}
                  >
                    <p className="text-gray-300">{contact.name}</p>
                    <p className="text-gray-400">{contact.phone}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="absolute inset-0 z-0">
          {[...Array(200)].map((_, i) => (
            <div
              key={i}
              className={`absolute bg-white/60 rounded-full duration-300 ${
                Math.random() > 0.5 ? "animate-twinkle" : ""
              }`}
              style={{
                width: `${Math.random() * 2 + 1}px`, // 1-3px size
                height: `${Math.random() * 2 + 1}px`, // 1-3px size
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDuration: `${Math.random() * 2 + 1.5}s`, // 1.5s - 3.5s
                zIndex: -1,
              }}
            />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
