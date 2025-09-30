import { Outlet, useLocation } from 'react-router-dom';
import { Bell, ChevronDown, Search, Settings } from 'lucide-react';
import Sidebar from '../components/layout/Sidebar';
import { useEffect, useState } from 'react';

const Header = () => {
  const location = useLocation();
  const [pageTitle, setPageTitle] = useState('Dashboard');

  useEffect(() => {
    const path = location.pathname;
    switch (path) {
      case '/':
        setPageTitle('Dashboard');
        break;
      case '/master/vendors':
        setPageTitle('Daftar Vendor');
        break;
      case '/master/asset-categories':
        setPageTitle('Kategori Asset');
        break;
      case '/master/expense-categories':
        setPageTitle('Kategori Biaya');
        break;
      case '/master/bank-accounts':
        setPageTitle('Rekening/Bank');
        break;
      case '/data/asset-purchase':
        setPageTitle('Pembelian Asset');
        break;
      case '/data/voucher':
        setPageTitle('Voucher');
        break;
      case '/data/payment':
        setPageTitle('Pembayaran');
        break;
      case '/data/ppn':
        setPageTitle('PPN');
        break;
      case '/report/asset':
        setPageTitle('Laporan Pembelian Asset');
        break;
      case '/report/voucher':
        setPageTitle('Laporan Voucher');
        break;
      case '/report/payment':
        setPageTitle('Laporan Pembayaran');
        break;
      case '/report/ppn':
        setPageTitle('Laporan PPN');
        break;
      case '/settings':
        setPageTitle('Pengaturan');
        break;
      default:
        setPageTitle('Halaman Tidak Ditemukan');
    }
  }, [location]);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-surface/80 px-6 backdrop-blur-md shadow-sm">
      <div className="flex flex-col">
        <span className="text-xs text-text-secondary">Pages / {pageTitle}</span>
        <h1 className="text-xl font-semibold text-text">{pageTitle}</h1>
      </div>
      <div className="flex items-center gap-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary" />
          <input
            type="search"
            placeholder="Type here..."
            className="w-64 bg-background border border-border rounded-xl py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary text-text"
          />
        </div>
        <button className="relative text-text-secondary hover:text-text transition-colors">
          <Bell className="h-6 w-6" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
          </span>
        </button>
        <button className="text-text-secondary hover:text-text transition-colors">
          <Settings className="h-6 w-6" />
        </button>
        <div className="flex items-center gap-3">
          <img
            src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
            alt="User avatar"
            className="h-10 w-10 rounded-full object-cover border-2 border-primary"
          />
          <div>
            <p className="font-semibold text-sm text-text">John Doe</p>
            <p className="text-xs text-text-secondary">Administrator</p>
          </div>
          <ChevronDown className="h-5 w-5 text-text-secondary" />
        </div>
      </div>
    </header>
  );
};

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
