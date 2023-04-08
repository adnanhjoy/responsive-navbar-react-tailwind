import './App.css';
import Assignment from './components/Assignment/Assignment';
import NavBar from './components/NavBar/NavBar';
import Pricing from './components/Pricing/Pricing';

function App() {
  return (
    <div className="App">
      <NavBar></NavBar>
      <Pricing></Pricing>
      <Assignment></Assignment>
    </div>
  );
}

export default App;
