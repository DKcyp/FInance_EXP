import React, { useState } from 'react';
import { Download, Filter } from 'lucide-react';
import { cn } from '../../lib/utils';

interface Payment {
  id: string;
  paymentType: 'Voucher' | 'Gaji';
  reference: string; // Voucher Number or Employee Name
  amount: number;
  paymentDate: string;
  status: 'Belum Bayar' | 'Sebagian' | 'Lunas';
}

const allPayments: Payment[] = [
  { id: '1', paymentType: 'Voucher', reference: 'VCR-001', amount: 1000000, paymentDate: '2024-05-02', status: 'Lunas' },
  { id: '2', paymentType: 'Gaji', reference: 'Budi Santoso', amount: 7500000, paymentDate: '2024-05-25', status: 'Belum Bayar' },
  { id: '3', paymentType: 'Voucher', reference: 'VCR-002', amount: 5000000, paymentDate: '2024-05-06', status: 'Lunas' },
  { id: '4', paymentType: 'Voucher', reference: 'VCR-004', amount: 1500000, paymentDate: '2024-05-15', status: 'Sebagian' },
  { id: '5', paymentType: 'Gaji', reference: 'Ani Wijaya', amount: 6000000, paymentDate: '2024-04-28', status: 'Lunas' },
];

const PaymentReport = () => {
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');

  const filteredPayments = allPayments.filter(payment => {
    const matchesType = filterType === 'all' || payment.paymentType === filterType;
    const matchesStatus = filterStatus === 'all' || payment.status === filterStatus;
    const paymentDateTime = new Date(payment.paymentDate).getTime();
    const startDateTime = startDate ? new Date(startDate).getTime() : 0;
    const endDateTime = endDate ? new Date(endDate).getTime() : Infinity;

    const matchesDate = paymentDateTime >= startDateTime && paymentDateTime <= endDateTime;

    return matchesType && matchesStatus && matchesDate;
  });

  const totalPaymentAmount = filteredPayments.reduce((sum, item) => sum + item.amount, 0);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value);
  };

  const handleExportPdf = () => {
    alert('Fungsi Export PDF akan diimplementasikan di sini.');
    console.log('Exporting Payment Report to PDF:', filteredPayments);
  };

  const handleExportExcel = () => {
    alert('Fungsi Export Excel akan diimplementasikan di sini.');
    console.log('Exporting Payment Report to Excel:', filteredPayments);
  };

  return (
    <div className="p-6 bg-surface rounded-xl shadow-card animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-text">Laporan Pembayaran</h2>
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
            <option value="Voucher">Voucher</option>
            <option value="Gaji">Gaji</option>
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
        <h3 className="text-xl font-semibold text-text mb-2">Total Jumlah Pembayaran</h3>
        <p className="text-2xl font-bold text-primary">{formatCurrency(totalPaymentAmount)}</p>
        <p className="text-sm text-text-secondary mt-1">Total nilai pembayaran berdasarkan filter yang dipilih.</p>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="min-w-full divide-y divide-border">
          <thead className="bg-background">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Tipe Pembayaran
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Referensi
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Jumlah
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Tanggal Bayar
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-surface divide-y divide-border">
            {filteredPayments.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-4 text-center text-text-secondary">Tidak ada data pembayaran untuk laporan ini.</td>
              </tr>
            ) : (
              filteredPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-background transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-text">{payment.paymentType}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-text-secondary">{payment.reference}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-text">{formatCurrency(payment.amount)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-text-secondary">{payment.paymentDate}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={cn(
                      "px-2 inline-flex text-xs leading-5 font-semibold rounded-full",
                      payment.status === 'Belum Bayar' && 'bg-error/20 text-error',
                      payment.status === 'Sebagian' && 'bg-warning/20 text-warning',
                      payment.status === 'Lunas' && 'bg-success/20 text-success',
                    )}>
                      {payment.status}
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

export default PaymentReport;
