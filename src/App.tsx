import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from 'antd';
import { TaskProvider } from './context/TaskContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Tasks from './pages/Tasks';
import StatsPage from './pages/StatsPage';
import './index.css';

const { Header, Content, Footer } = Layout;

const AppContent = () => {
  const { isDarkMode } = useTheme();

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ background: isDarkMode ? '#141414' : '#fff', textAlign: 'center' }}>
        <Navbar />
      </Header>
      <Content style={{ padding: '24px 50px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/stats" element={<StatsPage />} />
        </Routes>
      </Content>
      <Footer style={{ textAlign: 'center', backgroundColor: isDarkMode ? '#141414' : '#f0f2f5' }}>
      </Footer>
    </Layout>
  );
};

function App() {
  return (
    <ThemeProvider>
      <TaskProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </TaskProvider>
    </ThemeProvider>
  );
}

export default App;