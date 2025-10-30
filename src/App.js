import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">

        {/* 🌿 NAVBAR SECTION */}
        <nav style={{ backgroundColor: '#333', padding: '10px', color: 'white' }}>
          <a href="#" style={{ color: 'white', margin: '0 10px' }}>Home</a>
          <a href="#" style={{ color: 'white', margin: '0 10px' }}>About</a>
          <a href="#" style={{ color: 'white', margin: '0 10px' }}>Contact</a>
        </nav>

        {/* 🧾 SIMPLE FORM SECTION */}
        <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '15px', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
          <h2 style={{ color: '#333' }}>Simple Form</h2>
          <input
            type="text"
            placeholder="Enter your name"
            style={{ padding: '8px', marginRight: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          <button
            style={{
              padding: '8px 15px',
              borderRadius: '4px',
              backgroundColor: '#333',
              color: 'white',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Submit
          </button>
        </div>

        {/* ⚛️ DEFAULT REACT CONTENT */}
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
