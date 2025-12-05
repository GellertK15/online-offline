import './App.css';

function App() {
  const online = navigator.onLine;

  return (
    <div>
      <p>Browser Online: {navigator.onLine.toString()}</p>
    </div>
  );
}

export default App;
