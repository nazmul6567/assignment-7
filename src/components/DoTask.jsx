import { toast } from "react-toastify";

const DoTask = ({ taskCart, completedTask, setCompletedTask, setSelectedCart, selectedCart, setCarts  }) => {
  
  
  const handleResolve = (taskCart) => {
    setCompletedTask([...completedTask, taskCart]);  
    toast('✅ Task Completed')
  };
  const handleRemove = (taskCart) => {
    const filteredCart= selectedCart.filter(item => item.title !== taskCart.title)
    setSelectedCart(filteredCart)
    
    setCarts(prevCarts => 
      prevCarts.filter(cart => cart.title !== taskCart.title)
    );
  }

  return (
    <div className="card shadow-sm">
      <div className="shadow-md rounded-md cursor-pointer bg-slate-100 p-4 h-full">
        <h2 className="card-title mb-2">{taskCart.title}</h2>

        <button
          onClick={() => { handleResolve(taskCart);  handleRemove(taskCart)}}
          className="btn border-hidden w-full bg-green-500"
        >
          Complete
        </button>
      </div>
    </div>
  );
};

export default DoTask;
