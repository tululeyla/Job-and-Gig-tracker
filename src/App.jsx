export default function App() {
  const [count, setCount] = useState(0);
  const store = localStorage.getItem("counts");
  return (
    <div className="App">
      <h1>Hello, World!</h1>
    </div>
  );
}
