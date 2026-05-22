import { Menu, Switch, Space } from 'antd';
import { VscHome, VscListUnordered, VscGraph, VscColorMode } from 'react-icons/vsc';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isDarkMode, toggleDarkMode } = useTheme();

  const getSelectedKey = () => {
    if (location.pathname === '/') return 'home';
    if (location.pathname === '/tasks') return 'tasks';
    if (location.pathname === '/stats') return 'stats';
    return 'home';
  };

  return (
    <Menu
      mode="horizontal"
      selectedKeys={[getSelectedKey()]}
      onClick={({ key }) => {
        if (key === 'home') navigate('/');
        if (key === 'tasks') navigate('/tasks');
        if (key === 'stats') navigate('/stats');
      }}
      style={{
        marginBottom: 20,
        justifyContent: 'center',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Menu.Item key="home" icon={<VscHome size={18} />}>
        Inicio
      </Menu.Item>
      <Menu.Item key="tasks" icon={<VscListUnordered size={18} />}>
        Tareas
      </Menu.Item>
      <Menu.Item key="stats" icon={<VscGraph size={18} />}>
        Estadísticas
      </Menu.Item>
      <div style={{ marginLeft: 'auto', marginRight: 20 }}>
        <Space>
          <VscColorMode size={18} />
          <Switch checked={isDarkMode} onChange={toggleDarkMode} />
        </Space>
      </div>
    </Menu>
  );
};

export default Navbar;