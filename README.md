- What is JSX, and why is it used?
Ans: JSX is a syntax extension for JavaScript that allows writing HTML-like code in React. It makes the code more readable and intuitive by combining UI markup with logic. JSX gets compiled to regular JavaScript function calls by tools like Babel.


- What is the difference between State and Props?
Ans: State is internal data managed within a component that can change over time. Props are external data passed from parent to child components and are read-only. State is mutable and controlled by the component itself, while props are immutable and controlled by the parent.


- What is the useState hook, and how does it work?
Ans: useState is a React hook that allows functional components to manage state. It returns an array with the current state value and a setter function to update it. When the setter function is called, React re-renders the component with the new state value.


- How can you share state between components in React?
Ans: State can be shared by lifting it up to the closest common parent component and passing it down as props. Alternatively, you can use Context API for deeply nested components or state management libraries like Redux. The parent component manages the state and passes both the state value and updater functions to children.


- How is event handling done in React?
Ans: Events are handled using camelCase event attributes like onClick, onChange, etc., with JavaScript functions as handlers. Event handlers receive a synthetic event object that wraps the native browser event. You can pass functions directly or use arrow functions to pass arguments to event handlers.