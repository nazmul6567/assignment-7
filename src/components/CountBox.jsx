import Container from './Container';

const CountBox = ({ selectedCart, completedTask }) => {
  return (
    <Container>
      <div className="lg:grid grid-cols-2 gap-5 my-12 px-10 lg:px-0 space-y-5 lg:space-y-0">
        <div
          style={{
            background:
              "linear-gradient(to right, #632EE399, #9F62F290), url('/vector1.png')",
            filter: 'brightness(1) contrast(2)'
          }}
          className="bg-cover bg-center rounded-lg p-7 text-white h-48 md:h-64 flex flex-col items-center justify-center"
        >
          <h2 className="text-3xl">In-Progress</h2>
          <p className="font-semibold text-6xl">{selectedCart.length}</p>
        </div>
        <div
          style={{
            background:
              "linear-gradient(to right, #54CF6890, #00827A99), url('/vector1.png')",
            filter: 'brightness(1) contrast(2)'
          }}
          className="rounded-lg p-7 h-48 md:h-64 text-white flex flex-col items-center justify-center"
        >
          <h2 className="text-3xl">Resolved</h2>
          <p className="font-semibold text-6xl">{completedTask.length}</p>
        </div>
      </div>
    </Container>
  );
};

export default CountBox;
