console.log("Hello via Bun!");

const greet = (name: string) => {
  return `Hello, ${name}!`;
};

console.log(greet("World"));