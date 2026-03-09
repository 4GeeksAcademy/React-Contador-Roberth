import React, { useState, useEffect } from 'react'; // Combinado aquí
import ReactDOM from 'react-dom/client';

// Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap";

// Styles
import '../styles/index.css';

let Counter = () => {
  let [unidad, setUnidad] = useState(0);
  let [decena, setDecena] = useState(0);
  let [centena, setCentena] = useState(0);

  useEffect(() => {
    let interval = setInterval(() => {
      setUnidad((prevUnidad) => {
        if (prevUnidad < 9) {
          return prevUnidad + 1;
        } else {
          setDecena((prevDecena) => {
            if (prevDecena < 9) {
              return prevDecena + 1;
            } else {
              setCentena((prevCentena) => {
                if (prevCentena < 9) {
                  return prevCentena + 1;
                } else {
                  return 0;
                }
              });
              return 0;
            }
          });
          return 0;
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      <div className="counter">{centena}</div>
      <div className="counter">{decena}</div>
      <div className="counter">{unidad}</div>
    </div>
  );
};

// Para que se vea en el navegador, debes renderizar el componente
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Counter />
  </React.StrictMode>
);