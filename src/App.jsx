import { Suspense, useState } from 'react';
import { ToastContainer } from 'react-toastify';
import CartsContainer from './components/CartsContainer';
import CountBox from './components/CountBox';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Task from './components/Task';

const jsonLoader = fetch('/data.json').then(res => res.json());
const jsonPromise = jsonLoader;

function App() {
  const [selectedCart, setSelectedCart] = useState([]);
  // console.log(selectedCart)

  const [completedTask, setCompletedTask] = useState([]);
  // console.log(completedTask)

  const [carts, setCarts] = useState([]);

  return (
    <div className="bg-slate-200">
      <Navbar />
      <CountBox selectedCart={selectedCart} completedTask={completedTask} />

      <section className="text-black container mx-auto py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 mb-10">
        <div className="lg:col-span-8 p-10 lg:p-0">
          <Suspense fallback={<p>Loading....</p>}>
            <CartsContainer
              carts={carts}
              setCarts={setCarts}
              selectedCart={selectedCart}
              setSelectedCart={setSelectedCart}
              jsonPromise={jsonPromise}
            ></CartsContainer>
          </Suspense>
        </div>

        <div className="lg:col-span-4 space-y-5 p-10 lg:p-0">
          <Task
            completedTask={completedTask}
            setCompletedTask={setCompletedTask}
            selectedCart={selectedCart}
            setSelectedCart={setSelectedCart}
            setCarts={setCarts}
          />
        </div>
      </section>

      <Footer />
<ToastContainer />
    </div>
  );
}

export default App;

// const removeCart = (c) => {
//   const filteredCart = completedTask.filter(title => title.id !== c.id)
//   setCompletedTask(filteredCart)
// }
