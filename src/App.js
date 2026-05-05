import logo from './logo.svg';
import './App.css';
import AppRouter from './AppRouter'
import DataFetcher from './DataFetcher';
import Register from "./Register";
function App() {

  return (

    <div className='myDiv'>

      <AppRouter />
      <h1 className='myH1'>Welcome to Hostels Management</h1>
      <Register />
    </div>
    //   <DataFetcher />
  );
}

export default App;
