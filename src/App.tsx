// CareSense Mirror - Main App
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import NewObservation from './pages/NewObservation';
import CareEventLog from './pages/CareEventLog';
import Timeline from './pages/Timeline';
import SignalDictionary from './pages/SignalDictionary';
import PatternFinder from './pages/PatternFinder';
import ComfortPlans from './pages/ComfortPlans';
import RedFlags from './pages/RedFlags';
import CareTeamNotes from './pages/CareTeamNotes';
import HandoffSummary from './pages/HandoffSummary';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Onboarding from './pages/Onboarding';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="onboarding" element={<Onboarding />} />
            <Route path="new-observation" element={<NewObservation />} />
            <Route path="care-event" element={<CareEventLog />} />
            <Route path="timeline" element={<Timeline />} />
            <Route path="signals" element={<SignalDictionary />} />
            <Route path="patterns" element={<PatternFinder />} />
            <Route path="comfort-plans" element={<ComfortPlans />} />
            <Route path="red-flags" element={<RedFlags />} />
            <Route path="notes" element={<CareTeamNotes />} />
            <Route path="handoff" element={<HandoffSummary />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;