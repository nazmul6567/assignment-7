import { Calendar } from 'lucide-react';
import { toast } from 'react-toastify';

const Cart = ({ cart, selectedCart, setSelectedCart }) => {
  const handleCart = cart => {
    setSelectedCart([...selectedCart, cart]);
    toast('✅ In Progress');
  };

  return (
    <div onClick={() => handleCart(cart)} className="card space-y-4">
      <div className="shadow-md rounded-md cursor-pointer bg-slate-100 p-4 h-full ">
        <div className="flex justify-between">
          <h2 className="card-title md:text-xl">{cart.title}</h2>
          <div
            className={`${cart.status === 'Open' ? 'bg-green-200' : 'bg-yellow-200'} font-semibold rounded-full p-2 flex justify-center items-center gap-1`}
          >
            <img className="w-4 h-4" src="/dot.png" alt="" />{' '}
            <p>{cart.status}</p>
          </div>
        </div>

        <div className="text-gray-600">
          <p className="mb-2 mt-1">{cart.description}</p>

          <div className="grid grid-cols-4 gap-5 pr-3 justify-center items-center">
            <p>#{cart.id}</p>
            <p
              className={`${cart.priority === 'HIGH' ? 'text-red-700' : cart.priority === 'MEDIUM' ? 'text-amber-400' : 'text-green-700'} font-semibold`}
            >
              {cart.priority}
            </p>

            <p>{cart.customer}</p>
            <p className="flex gap-1">
              <Calendar className="" />
              {cart.createdAt}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
