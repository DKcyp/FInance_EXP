import React, { useState } from 'react';
import { Download, Filter } from 'lucide-react';
import { cn } from '../../lib/utils';

interface PPNItem {
  id: string;
  type: 'Masukan' | 'Keluaran';
  reference: string; // Invoice Number
  amount: number;
  transactionDate: string;
  dueDate: string;
  status: 'Belum Bayar' | 'Sebagian' | 'Lunas' | 'Terlapor';
}

const allPPNItems: PPNItem[] = [
  { id: '1', type: 'Masukan', reference: 'INV-SUP-001', amount: 1250000, transactionDate: '2024-04-10', dueDate: '2024-05-10', status: 'Lunas' },
  { id: '2', type: 'Keluaran', reference: 'INV-CUS-005', amount: 1500000, transactionDate: '2024-04-15', dueDate: '2024-05-15', status: 'Belum Bayar' },
  { id: '3', type: 'Masukan', reference: 'INV-SUP-002', amount: 800000, transactionDate: '2024-05-01', dueDate: '2024-06-01', status: 'Belum Bayar' },
  { id: '4', type: 'Keluaran', reference: 'INV-CUS-006', amount: 2000000, transactionDate: '2024-05-05', dueDate: '2024-06-05', status: 'Terlapor' },
  { id: '5', type: 'Masukan', reference: 'INV-SUP-003', amount: 500000, transactionDate: '2024-05-10', dueDate: '2024-06-10', status: 'Lunas' },
];

const PPNReport = () => {
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');

  const filteredPPNItems = allPPNItems.filter(item => {
    const matchesType = filterType === 'all' || item.type === filterType;
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    const transactionDateTime = new Date(item.transactionDate).getTime();
    const startDateTime = startDate ? new Date(startDate).getTime() : 0;
    const endDateTime = endDate ? new Date(endDate).getTime() : Infinity;

    const matchesDate = transactionDateTime >= startDateTime && transactionDateTime <= endDateTime;

    return matchesType && matchesStatus && matchesDate;
  });

  const totalPPNMasukan = filteredPPNItems
    .filter(item => item.type === 'Masukan')
    .reduce((sum, item) => sum + item.amount, 0);

  const totalPPNKeluaran = filteredPPNItems
    .filter(item => item.type === 'Keluaran')
    .reduce((sum, item) => sum + item.amount, 0);

  const taxBalance = totalPPNKeluaran - totalPPNMasukan;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value);
  };

  const handleExportPdf = () => {
    alert('Fungsi Export PDF akan diimplementasikan di sini.');
    console.log('Exporting PPN Report to PDF:', filteredPPNItems);
  };

  const handleExportExcel = () => {
    alert('Fungsi Export Excel akan diimplementasikan di sini.');
    console.log('Exporting PPN Report to Excel:', filteredPPNItems);
  };

  return (
    <div className="p-6 bg-surface rounded-xl shadow-card animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-text">Laporan PPN</h2>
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

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 p-4 bg-background rounded-lg border border-border">
        <div>
          <label htmlFor="filterType" className="block text-sm font-medium text-text mb-1">Filter Tipe</label>
          <select
            id="filterType"
            className="w-full p-2 rounded-lg bg-surface border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">Semua Tipe</option>
            <option value="Masukan">Masukan</option>
            <option value="Keluaran">Keluaran</option>
          </select>
        </div>
        <div>
          <label htmlFor="filterStatus" className="block text-sm font-medium text-text mb-1">Filter Status</label>
          <select
            id="filterStatus"
            className="w-full p-2 rounded-lg bg-surface border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">Semua Status</option>
            <option value="Belum Bayar">Belum Bayar</option>
            <option value="Sebagian">Sebagian</option>
            <option value="Lunas">Lunas</option>
            <option value="Terlapor">Terlapor</option>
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-background p-4 rounded-lg shadow-inner border border-border">
          <h3 className="text-lg font-semibold text-text mb-1">Total PPN Masukan</h3>
          <p className="text-xl font-bold text-success">{formatCurrency(totalPPNMasukan)}</p>
        </div>
        <div className="bg-background p-4 rounded-lg shadow-inner border border-border">
          <h3 className="text-lg font-semibold text-text mb-1">Total PPN Keluaran</h3>
          <p className="text-xl font-bold text-error">{formatCurrency(totalPPNKeluaran)}</p>
        </div>
        <div className="bg-background p-4 rounded-lg shadow-inner border border-border">
          <h3 className="text-lg font-semibold text-text mb-1">Saldo Pajak (Keluaran - Masukan)</h3>
          <p className={cn("text-xl font-bold", taxBalance >= 0 ? 'text-error' : 'text-success')}>
            {formatCurrency(taxBalance)}
          </p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="min-w-full divide-y divide-border">
          <thead className="bg-background">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Tipe
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Referensi
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Jumlah
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Tgl Transaksi
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Jatuh Tempo
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-surface divide-y divide-border">
            {filteredPPNItems.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-4 text-center text-text-secondary">Tidak ada data PPN untuk laporan ini.</td>
              </tr>
            ) : (
              filteredPPNItems.map((item) => (
                <tr key={item.id} className="hover:bg-background transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-text">{item.type}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-text-secondary">{item.reference}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-text">{formatCurrency(item.amount)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-text-secondary">{item.transactionDate}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={cn(
                      "flex items-center gap-1",
                      new Date(item.dueDate) < new Date() && item.status !== 'Lunas' && 'text-error font-medium',
                      new Date(item.dueDate) >= new Date() && 'text-text-secondary'
                    )}>
                      {item.dueDate}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={cn(
                      "px-2 inline-flex text-xs leading-5 font-semibold rounded-full",
                      item.status === 'Belum Bayar' && 'bg-error/20 text-error',
                      item.status === 'Sebagian' && 'bg-warning/20 text-warning',
                      item.status === 'Lunas' && 'bg-success/20 text-success',
                      item.status === 'Terlapor' && 'bg-primary/20 text-primary',
                    )}>
                      {item.status}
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

export default PPNReport;
