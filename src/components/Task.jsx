import DoTask from './DoTask';
import Resolved from './Resolved';

const Task = ({
  selectedCart,
  completedTask,
  setCompletedTask,
  setSelectedCart,
  setCarts,
}) => {
  return (
    <div className="space-y-4">
      <h2 className="font-semibold text-3xl">Task Status</h2>
      <div className="space-y-4">
        {selectedCart.length ? (
          selectedCart.map((taskCart, index) => (
            <DoTask
              selectedCart={selectedCart}
              setSelectedCart={setSelectedCart}
              completedTask={completedTask}
              setCompletedTask={setCompletedTask}
              setCarts={setCarts}
              key={index}
              taskCart={taskCart}
            />
          ))
        ) : (
          <p>Select a ticket to add to Task Status</p>
        )}
      </div>

      <h2 className="font-semibold text-3xl">Resolved Task</h2>
      <div className="space-y-4">
        {completedTask.length ? (
          completedTask.map((completed, index) => (
            <Resolved key={index} completed={completed}></Resolved>
          ))
        ) : (
          <p>No resolved tasks yet.</p>
        )}
      </div>
    </div>
  );
};

export default Task;
