import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/utils';
import {
  LayoutDashboard,
  Database,
  Table,
  LogOut,
  Settings,
  SquareStack,
  LifeBuoy,
  FileText, // For reports
  FolderOpen, // For master data
  ClipboardList, // For data entry
} from 'lucide-react';

const mainNavItems = [
  { href: '/', icon: LayoutDashboard, label: 'Dashboard' },
];

const masterNavItems = [
  { href: '/master/vendors', label: 'Daftar Vendor' },
  { href: '/master/asset-categories', label: 'Kategori Asset' },
  { href: '/master/expense-categories', label: 'Kategori Biaya' },
  { href: '/master/bank-accounts', label: 'Rekening/Bank' },
];

const dataNavItems = [
  { href: '/data/asset-purchase', label: 'Pembelian Asset' },
  { href: '/data/voucher', label: 'Voucher' },
  { href: '/data/payment', label: 'Pembayaran' },
  { href: '/data/ppn', label: 'PPN' },
];

const reportNavItems = [
  { href: '/report/asset', label: 'Laporan Pembelian Asset' },
  { href: '/report/voucher', label: 'Laporan Voucher' },
  { href: '/report/payment', label: 'Laporan Pembayaran' },
  { href: '/report/ppn', label: 'Laporan PPN' },
];

const Sidebar = () => {
  return (
    <aside className="w-64 flex-col border-r border-border bg-surface lg:flex shadow-lg">
      <div className="flex h-16 items-center justify-center border-b border-border px-6">
        <div className="flex items-center gap-2 font-semibold text-lg">
          <SquareStack className="h-7 w-7 text-primary" />
          <span className="text-text">Finance<span className="text-primary">Dash</span></span>
        </div>
      </div>
      <nav className="flex flex-1 flex-col gap-2 p-4 overflow-y-auto"> {/* Added overflow-y-auto */}
        {mainNavItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.href}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-text-secondary transition-all hover:text-text hover:bg-secondary/20',
                isActive && 'bg-primary/10 text-primary font-semibold shadow-sm'
              )
            }
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </NavLink>
        ))}

        <div className="mt-6 mb-2 px-4 text-xs uppercase text-text-secondary font-semibold">
          Master Data
        </div>
        {masterNavItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.href}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-text-secondary transition-all hover:text-text hover:bg-secondary/20 pl-7', // Indented
                isActive && 'bg-primary/10 text-primary font-semibold shadow-sm'
              )
            }
          >
            {item.label}
          </NavLink>
        ))}

        <div className="mt-6 mb-2 px-4 text-xs uppercase text-text-secondary font-semibold">
          Data Transaksi
        </div>
        {dataNavItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.href}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-text-secondary transition-all hover:text-text hover:bg-secondary/20 pl-7', // Indented
                isActive && 'bg-primary/10 text-primary font-semibold shadow-sm'
              )
            }
          >
            {item.label}
          </NavLink>
        ))}

        <div className="mt-6 mb-2 px-4 text-xs uppercase text-text-secondary font-semibold">
          Laporan
        </div>
        {reportNavItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.href}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-text-secondary transition-all hover:text-text hover:bg-secondary/20 pl-7', // Indented
                isActive && 'bg-primary/10 text-primary font-semibold shadow-sm'
              )
            }
          >
            {item.label}
          </NavLink>
        ))}

        <div className="mt-6 mb-2 px-4 text-xs uppercase text-text-secondary font-semibold">
          Account Pages
        </div>
         <NavLink
            to="/settings"
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-text-secondary transition-all hover:text-text hover:bg-secondary/20',
                isActive && 'bg-primary/10 text-primary font-semibold shadow-sm'
              )
            }
          >
            <Settings className="h-5 w-5" />
            Pengaturan
          </NavLink>
        <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-text-secondary transition-all hover:text-error hover:bg-error/10">
          <LogOut className="h-5 w-5" />
          Keluar
        </button>
      </nav>
      <div className="mt-auto p-4">
        <div className="bg-secondary/20 p-4 rounded-xl text-center shadow-card">
          <LifeBuoy className="h-8 w-8 text-primary mx-auto mb-3" />
          <p className="text-sm font-semibold text-text mb-1">Butuh Bantuan?</p>
          <p className="text-xs text-text-secondary mb-4">Silakan periksa dokumentasi kami.</p>
          <button className="w-full bg-primary text-white py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors shadow-md">
            DOKUMENTASI
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
