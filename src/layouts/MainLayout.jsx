import Topbar from './Topbar';
import Sidebar from './Sidebar';
import './MainLayout.css';

function MainLayout({ children }) {
  return (
    <div className="layout">
      <Topbar />
      <Sidebar />
      <main className="layout__main">
        {children}
      </main>
    </div>
  );
}

export default MainLayout;
