import logo from './logo.svg';
import './App.css';
import OtpInput from './components/OtpInput';

function App() {
  return (
    <div className="App">
      <OtpInput otpLength={8}/>
    </div>
  );
}

export default App;
