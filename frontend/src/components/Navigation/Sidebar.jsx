import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Truck, 
  UserCheck, 
  Map, 
  BarChart3, 
  FileText,
  Settings 
} from 'lucide-react';
import '../../styles/sidebar.css';

export default function Sidebar({ isOpen, userRole }) {
  const location = useLocation();

  const adminMenus = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/clients', label: 'Clients', icon: Users },
    { path: '/vendors', label: 'Vendors', icon: Truck },
    { path: '/employees', label: 'Employees', icon: UserCheck },
    { path: '/trips', label: 'Trips', icon: Map },
    { path: '/billing', label: 'Billing', icon: BarChart3 },
    { path: '/reports', label: 'Reports', icon: FileText },
    { path: '/settings', label: 'Settings', icon: Settings }
  ];

  const vendorMenus = [
    { path: '/vendor/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/vendor/trips', label: 'My Trips', icon: Map },
    { path: '/vendor/billing', label: 'Billing', icon: BarChart3 },
    { path: '/vendor/reports', label: 'Reports', icon: FileText }
  ];

  const employeeMenus = [
    { path: '/employee/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/employee/trips', label: 'My Trips', icon: Map },
    { path: '/employee/incentives', label: 'Incentives', icon: BarChart3 }
  ];

  const menus = userRole === 'admin' ? adminMenus : 
                userRole === 'vendor' ? vendorMenus : 
                employeeMenus;

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <nav className="sidebar-nav">
        {menus.map((menu) => {
          const Icon = menu.icon;
          const isActive = location.pathname === menu.path;
          return (
            <Link
              key={menu.path}
              to={menu.path}
              className={`sidebar-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={20} />
              <span>{menu.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
