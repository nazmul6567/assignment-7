import Container from "./Container";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 px-8 py-12 ">
      <Container>
        <div className="grid lg:grid-cols-5 gap-7">
          <div>
            <h3 className="text-white font-semibold mb-2">
              CS — Ticket System
            </h3>
            <p className="text-sm text-[#A1A1AA]">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
            </p>
          </div>
          <div>
            <h4 className="text-white   mb-2">Company</h4>
            <ul className="text-[#A1A1AA]  space-y-3 text-sm">
              <li>About Us</li>
              <li>Our Mission</li>
              <li>Contact Saled</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-2">Services</h4>
            <ul className="text-[#A1A1AA]  space-y-3 text-sm">
              <li>Products & Services</li>
              <li>Customer Stories</li>
              <li>Download Apps</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-2">Information</h4>
            <ul className="text-[#A1A1AA]  space-y-3 text-sm">
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Join Us</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-2">Social Links</h4>
            <ul className="text-[#A1A1AA]  space-y-3 text-sm">
              <li className="flex gap-1"><img src="https://i.ibb.co.com/spL2M9Sy/fi-5969020.png" alt="" />@CS — Ticket System</li>
              <li className="flex gap-1"><img src="https://i.ibb.co.com/4nqhxyn0/fi-145807.png" alt="" />@CS — Ticket System</li>
              <li className="flex gap-1"><img src="https://i.ibb.co.com/wF34GhKn/fi-5968764.png" alt="" />@CS — Ticket System</li>
              <li className="flex gap-1"><img src="https://i.ibb.co.com/7wh0sQF/fi-6244710.png" alt="" />support@cst.com</li>
            </ul>
          </div>
        </div>
        <div className="text-center mt-8">
          © 2025 CS — Ticket System. All rights reserved.
        </div>
      </Container>
    </footer>
  );
};

export default Footer;