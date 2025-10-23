import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Aim from './pages/Aim';
import Theory from './pages/Theory';
import Objective from './pages/Objective';
import Procedure from './pages/Procedure';
import Simulation from './pages/Simulation';

import References from './pages/References';
import Feedback from './pages/Feedback';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Aim />} />
          <Route path="/theory" element={<Theory />} />
          <Route path="/objective" element={<Objective />} />
          <Route path="/procedure" element={<Procedure />} />
          <Route path="/simulation" element={<Simulation />} />
        
          <Route path="/references" element={<References />} />
        <Route path="/feedback" element={<Feedback />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
