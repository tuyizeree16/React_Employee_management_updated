import './App.css';
import FooterComponent from './components/FooterComponent';
import HeaderComponent from './components/HeaderComponent';
import ListEmployeeComponent from './components/ListEmployeeComponent';
import EmployeeComponent from './components/EmployeeComponent';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HelloWorld from './HelloWorld'; // ✅ also corrected “Helloword” → “HelloWorld”

function App() {
  return (
    <>
      <BrowserRouter>
        <HeaderComponent />

        <div className="container mt-3">
          <Routes>
            {/* ✅ Default route */}
            <Route path='/' element={<ListEmployeeComponent />} />

            {/* ✅ Employee list */}
            <Route path='/employees' element={<ListEmployeeComponent />} />

            {/* ✅ Add new employee */}
            <Route path='/add-employee' element={<EmployeeComponent />} />

            {/* ✅ Edit existing employee */}
            <Route path='/edit-employee/:id' element={<EmployeeComponent />} />

            {/* Optional HelloWorld route if needed */}
            <Route path='/hello' element={<HelloWorld />} />
          </Routes>
        </div>

        <FooterComponent />
      </BrowserRouter>
    </>
  );
}

export default App;
