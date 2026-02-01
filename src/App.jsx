import './App.css'

function App() {
  return (
    <div className="main-container">
      
      {/* HEADER ROW */}
      <div className="top-row">
        <div className="top-left-right"></div>
        
        <div className="top-center">
          <div className="top-center-contents">Rancis</div>
          <div className="top-center-contents">Santos</div>
        </div>
        
        <div className="top-left-right"></div>
      </div>

      {/* MIDDLE ROW */}
      <div className="middle-row">
        {/* Large Left Box */}
        <div className="middle-left"></div>
        
        {/* Right Column (Stacked Boxes) */}
        <div className="middle-right">
          <div className="middle-right-box-up"></div>
          <div className="middle-right-box-down"></div>
        </div>
      </div>

      {/* FOOTER ROW */}
      <div className="bottom-row">
        <div className="bottom-left-right"></div>
        
        <div className="bottom-center">C-PEITEL3</div>
        <div className="bottom-center">IT3A</div>
        
        <div className="bottom-left-right"></div>
      </div>

    </div>
  )
}

export default App