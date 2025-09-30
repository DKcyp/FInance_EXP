import React, { useState } from 'react';
import { Download, Filter } from 'lucide-react';
import { cn } from '../../lib/utils';

interface Voucher {
  id: string;
  voucherNumber: string;
  date: string;
  amount: number;
  category: string;
  status: 'Draft' | 'PTJ' | 'Approved' | 'Paid' | 'Rejected';
}

const allVouchers: Voucher[] = [
  { id: '1', voucherNumber: 'VCR-001', date: '2024-05-01', amount: 1000000, category: 'Operasional', status: 'Approved' },
  { id: '2', voucherNumber: 'VCR-002', date: '2024-05-05', amount: 5000000, category: 'Vendor', status: 'Paid' },
  { id: '3', voucherNumber: 'VCR-003', date: '2024-05-10', amount: 2500000, category: 'Gaji', status: 'Draft' },
  { id: '4', voucherNumber: 'VCR-004', date: '2024-05-12', amount: 1500000, category: 'Marketing', status: 'PTJ' },
  { id: '5', voucherNumber: 'VCR-005', date: '2024-04-20', amount: 3000000, category: 'Operasional', status: 'Paid' },
  { id: '6', voucherNumber: 'VCR-006', date: '2024-04-25', amount: 1200000, category: 'Maintenance', status: 'Approved' },
];

const VoucherReport = () => {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');

  const filteredVouchers = allVouchers.filter(voucher => {
    const matchesStatus = filterStatus === 'all' || voucher.status === filterStatus;
    const voucherDateTime = new Date(voucher.date).getTime();
    const startDateTime = startDate ? new Date(startDate).getTime() : 0;
    const endDateTime = endDate ? new Date(endDate).getTime() : Infinity;

    const matchesDate = voucherDateTime >= startDateTime && voucherDateTime <= endDateTime;

    return matchesStatus && matchesDate;
  });

  const totalVoucherAmount = filteredVouchers.reduce((sum, item) => sum + item.amount, 0);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value);
  };

  const handleExportPdf = () => {
    alert('Fungsi Export PDF akan diimplementasikan di sini.');
    console.log('Exporting Voucher Report to PDF:', filteredVouchers);
  };

  const handleExportExcel = () => {
    alert('Fungsi Export Excel akan diimplementasikan di sini.');
    console.log('Exporting Voucher Report to Excel:', filteredVouchers);
  };

  return (
    <div className="p-6 bg-surface rounded-xl shadow-card animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-text">Laporan Voucher</h2>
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
            <option value="Draft">Draft</option>
            <option value="PTJ">PTJ</option>
            <option value="Approved">Approved</option>
            <option value="Paid">Paid</option>
            <option value="Rejected">Rejected</option>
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
        <h3 className="text-xl font-semibold text-text mb-2">Total Jumlah Voucher</h3>
        <p className="text-2xl font-bold text-primary">{formatCurrency(totalVoucherAmount)}</p>
        <p className="text-sm text-text-secondary mt-1">Total nilai voucher berdasarkan filter yang dipilih.</p>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="min-w-full divide-y divide-border">
          <thead className="bg-background">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                No. Voucher
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Tanggal
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Jumlah
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Kategori
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-surface divide-y divide-border">
            {filteredVouchers.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-4 text-center text-text-secondary">Tidak ada data voucher untuk laporan ini.</td>
              </tr>
            ) : (
              filteredVouchers.map((voucher) => (
                <tr key={voucher.id} className="hover:bg-background transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-text">{voucher.voucherNumber}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-text-secondary">{voucher.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-text">{formatCurrency(voucher.amount)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-text-secondary">{voucher.category}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={cn(
                      "px-2 inline-flex text-xs leading-5 font-semibold rounded-full",
                      voucher.status === 'Draft' && 'bg-text-secondary/20 text-text-secondary',
                      voucher.status === 'PTJ' && 'bg-warning/20 text-warning',
                      voucher.status === 'Approved' && 'bg-primary/20 text-primary',
                      voucher.status === 'Paid' && 'bg-success/20 text-success',
                      voucher.status === 'Rejected' && 'bg-error/20 text-error',
                    )}>
                      {voucher.status}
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

export default VoucherReport;
