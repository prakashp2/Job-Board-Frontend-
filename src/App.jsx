import { Routes, Route } from 'react-router-dom';
import Layout from './layout/Layout.jsx';

import Home from './pages/Home.jsx';
import LandingPage from './pages/LandingPage.jsx';
import UserSide from './pages/UserSide.jsx';
import Resume from './pages/Resume.jsx';
import AuthForm from './pages/AuthForm.jsx';
import PostJob from './pages/PostJob.jsx';
import Chat from './pages/Chat.jsx';
import AdminPanel from './Admin/Admin.jsx';
import Recruiter from './Recruiter/Recruiter.jsx';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path='/' element={<Home />} />
        <Route path='/landingpage' element={<LandingPage />} />
        <Route path='/user' element={<UserSide />} />
        <Route path='/resume' element={<Resume />} />
        <Route path='/signin' element={<AuthForm />} />
        <Route path='/post' element={<PostJob />} />
        <Route path='/chat' element={<Chat />} />
        <Route path='/admin' element={<AdminPanel />} />
        <Route path='/recruiter' element={<Recruiter />} />
      </Route>
    </Routes>
  );
}

export default App;
