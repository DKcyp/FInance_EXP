import React, { useState } from 'react';
import { Download, FileText, Filter } from 'lucide-react';
import { cn } from '../../lib/utils';

interface AssetPurchaseItem {
  id: string;
  assetName: string;
  vendor: string;
  price: number;
  purchaseDate: string;
  status: 'Baru' | 'Digunakan' | 'Maintenance' | 'Rusak';
}

const allAssetPurchases: AssetPurchaseItem[] = [
  { id: '1', assetName: 'Laptop Dell XPS 15', vendor: 'PT. Tech Solutions', price: 25000000, purchaseDate: '2023-01-15', status: 'Digunakan' },
  { id: '2', assetName: 'Meja Kantor Ergonomis', vendor: 'CV. Furni Modern', price: 3500000, purchaseDate: '2023-02-20', status: 'Baru' },
  { id: '3', assetName: 'Printer Laserjet HP', vendor: 'UD. Office Supplies', price: 7000000, purchaseDate: '2023-03-10', status: 'Maintenance' },
  { id: '4', assetName: 'Monitor Samsung 27"', vendor: 'PT. Tech Solutions', price: 4000000, purchaseDate: '2023-04-01', status: 'Digunakan' },
  { id: '5', assetName: 'Kursi Gaming', vendor: 'CV. Furni Modern', price: 2000000, purchaseDate: '2023-05-05', status: 'Baru' },
];

const AssetReport = () => {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');

  const filteredPurchases = allAssetPurchases.filter(purchase => {
    const matchesStatus = filterStatus === 'all' || purchase.status === filterStatus;
    const purchaseDateTime = new Date(purchase.purchaseDate).getTime();
    const startDateTime = startDate ? new Date(startDate).getTime() : 0;
    const endDateTime = endDate ? new Date(endDate).getTime() : Infinity;

    const matchesDate = purchaseDateTime >= startDateTime && purchaseDateTime <= endDateTime;

    return matchesStatus && matchesDate;
  });

  const totalAssetValue = filteredPurchases.reduce((sum, item) => sum + item.price, 0);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value);
  };

  const handleExportPdf = () => {
    alert('Fungsi Export PDF akan diimplementasikan di sini.');
    console.log('Exporting Asset Report to PDF:', filteredPurchases);
  };

  const handleExportExcel = () => {
    alert('Fungsi Export Excel akan diimplementasikan di sini.');
    console.log('Exporting Asset Report to Excel:', filteredPurchases);
  };

  return (
    <div className="p-6 bg-surface rounded-xl shadow-card animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-text">Laporan Pembelian Asset</h2>
        <div className="flex gap-3">
          <button
            onClick={handleExportPdf}
            className="flex items-center gap-2 bg-error text-white py-2 px-4 rounded-lg text-base font-medium hover:bg-error/90 transition-colors shadow-md"
          >
            <Download className="h-5 w-5" /> Export PDF
          </button>
          <button
            onClick={handleExportExcel}
            className="flex items-center gap-2 bg-success text-white py-2 px-4 rounded-lg text-base font-medium hover:bg-success/90 transition-colors shadow-md"
          >
            <Download className="h-5 w-5" /> Export Excel
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 p-4 bg-background rounded-lg border border-border">
        <div>
          <label htmlFor="filterStatus" className="block text-sm font-medium text-text mb-1">Filter Status</label>
          <select
            id="filterStatus"
            className="w-full p-2 rounded-lg bg-surface border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">Semua Status</option>
            <option value="Baru">Baru</option>
            <option value="Digunakan">Digunakan</option>
            <option value="Maintenance">Maintenance</option>
            <option value="Rusak">Rusak</option>
          </select>
        </div>
        <div>
          <label htmlFor="startDate" className="block text-sm font-medium text-text mb-1">Dari Tanggal</label>
          <input
            type="date"
            id="startDate"
            className="w-full p-2 rounded-lg bg-surface border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="endDate" className="block text-sm font-medium text-text mb-1">Sampai Tanggal</label>
          <input
            type="date"
            id="endDate"
            className="w-full p-2 rounded-lg bg-surface border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-background p-4 rounded-lg shadow-inner mb-6 border border-border">
        <h3 className="text-xl font-semibold text-text mb-2">Ringkasan Nilai Asset</h3>
        <p className="text-2xl font-bold text-primary">{formatCurrency(totalAssetValue)}</p>
        <p className="text-sm text-text-secondary mt-1">Total nilai asset berdasarkan filter yang dipilih.</p>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="min-w-full divide-y divide-border">
          <thead className="bg-background">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Nama Asset
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Vendor
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Harga
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Tanggal Beli
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-surface divide-y divide-border">
            {filteredPurchases.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-4 text-center text-text-secondary">Tidak ada data pembelian asset untuk laporan ini.</td>
              </tr>
            ) : (
              filteredPurchases.map((purchase) => (
                <tr key={purchase.id} className="hover:bg-background transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-text">{purchase.assetName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-text-secondary">{purchase.vendor}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-text">{formatCurrency(purchase.price)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-text-secondary">{purchase.purchaseDate}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={cn(
                      "px-2 inline-flex text-xs leading-5 font-semibold rounded-full",
                      purchase.status === 'Baru' && 'bg-primary/20 text-primary',
                      purchase.status === 'Digunakan' && 'bg-success/20 text-success',
                      purchase.status === 'Maintenance' && 'bg-warning/20 text-warning',
                      purchase.status === 'Rusak' && 'bg-error/20 text-error',
                    )}>
                      {purchase.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AssetReport;
