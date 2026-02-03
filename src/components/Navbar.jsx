import Container from './Container';

const Navbar = () => {
  return (
    <div className="bg-white shadow-md border-b-[0.5px] border-gray-300">
      <Container>
        <nav className="text-black px-8 md:px-0 py-4 flex flex-col gap-3 lg:flex-row justify-between items-center">
          <h1 className="md:text-2xl text-sm font-bold ">CS — Ticket System</h1>
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6">
            <a href="#">Home</a>
            <a href="#">FAQ</a>
            <a href="#">Changelog</a>
            <a href="#">Blog</a>
            <a href="#">Download</a>
            <a href="#">Contact</a>
            <button className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white px-4 py-2 rounded-lg hover:cursor-pointer">
              + New Ticket
            </button>
          </div>
        </nav>
      </Container>
    </div>
  );
};

export default Navbar;
