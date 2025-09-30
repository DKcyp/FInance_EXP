import React, { useState } from 'react';
import Modal from '../../components/ui/Modal';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { cn } from '../../lib/utils';

interface Payment {
  id: string;
  paymentType: 'Voucher' | 'Gaji';
  reference: string; // Voucher Number or Employee Name
  amount: number;
  paymentDate: string;
  status: 'Belum Bayar' | 'Sebagian' | 'Lunas';
}

const initialPayments: Payment[] = [
  { id: '1', paymentType: 'Voucher', reference: 'VCR-001', amount: 1000000, paymentDate: '2024-05-02', status: 'Lunas' },
  { id: '2', paymentType: 'Gaji', reference: 'Budi Santoso', amount: 7500000, paymentDate: '2024-05-25', status: 'Belum Bayar' },
  { id: '3', paymentType: 'Voucher', reference: 'VCR-002', amount: 5000000, paymentDate: '2024-05-06', status: 'Lunas' },
  { id: '4', paymentType: 'Voucher', reference: 'VCR-004', amount: 1500000, paymentDate: '2024-05-15', status: 'Sebagian' },
];

const PaymentProcessing = () => {
  const [payments, setPayments] = useState<Payment[]>(initialPayments);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [currentPayment, setCurrentPayment] = useState<Payment | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value);
  };

  const handleAddPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPayment) {
      setPayments([...payments, { ...currentPayment, id: String(payments.length + 1) }]);
      setIsAddModalOpen(false);
      setCurrentPayment(null);
    }
  };

  const handleEditPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPayment) {
      setPayments(payments.map(p => (p.id === currentPayment.id ? currentPayment : p)));
      setIsEditModalOpen(false);
      setCurrentPayment(null);
    }
  };

  const handleDeletePayment = () => {
    if (currentPayment) {
      setPayments(payments.filter(p => p.id !== currentPayment.id));
      setIsDeleteModalOpen(false);
      setCurrentPayment(null);
    }
  };

  const filteredPayments = payments.filter(payment =>
    payment.paymentType.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-surface rounded-xl shadow-card animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-text">Proses Pembayaran</h2>
        <button
          onClick={() => { setCurrentPayment({ id: '', paymentType: 'Voucher', reference: '', amount: 0, paymentDate: '', status: 'Belum Bayar' }); setIsAddModalOpen(true); }}
          className="flex items-center gap-2 bg-primary text-white py-2 px-4 rounded-lg text-base font-medium hover:bg-primary/90 transition-colors shadow-md"
        >
          <Plus className="h-5 w-5" /> Proses Pembayaran Baru
        </button>
      </div>

      <div className="mb-4 relative">
        <input
          type="text"
          placeholder="Cari pembayaran..."
          className="w-full p-3 pl-10 rounded-lg bg-background border border-border text-text placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary h-5 w-5" />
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
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-text-secondary uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="bg-surface divide-y divide-border">
            {filteredPayments.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-4 text-center text-text-secondary">Tidak ada pembayaran ditemukan.</td>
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
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => { setCurrentPayment(payment); setIsEditModalOpen(true); }}
                      className="text-secondary hover:text-secondary/80 mr-3"
                      aria-label={`Edit ${payment.reference}`}
                    >
                      <Edit className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => { setCurrentPayment(payment); setIsDeleteModalOpen(true); }}
                      className="text-error hover:text-error/80"
                      aria-label={`Hapus ${payment.reference}`}
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add Payment Modal */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Proses Pembayaran Baru">
        <form onSubmit={handleAddPayment} className="space-y-4">
          <div>
            <label htmlFor="paymentType" className="block text-sm font-medium text-text mb-1">Tipe Pembayaran</label>
            <select
              id="paymentType"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPayment?.paymentType || 'Voucher'}
              onChange={(e) => setCurrentPayment(prev => prev ? { ...prev, paymentType: e.target.value as Payment['paymentType'] } : null)}
              required
            >
              <option value="Voucher">Voucher</option>
              <option value="Gaji">Gaji</option>
            </select>
          </div>
          <div>
            <label htmlFor="reference" className="block text-sm font-medium text-text mb-1">Referensi (No. Voucher / Nama Karyawan)</label>
            <input
              type="text"
              id="reference"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPayment?.reference || ''}
              onChange={(e) => setCurrentPayment(prev => prev ? { ...prev, reference: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-text mb-1">Jumlah (IDR)</label>
            <input
              type="number"
              id="amount"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPayment?.amount || 0}
              onChange={(e) => setCurrentPayment(prev => prev ? { ...prev, amount: parseFloat(e.target.value) } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="paymentDate" className="block text-sm font-medium text-text mb-1">Tanggal Pembayaran</label>
            <input
              type="date"
              id="paymentDate"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPayment?.paymentDate || ''}
              onChange={(e) => setCurrentPayment(prev => prev ? { ...prev, paymentDate: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-text mb-1">Status Pembayaran</label>
            <select
              id="status"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPayment?.status || 'Belum Bayar'}
              onChange={(e) => setCurrentPayment(prev => prev ? { ...prev, status: e.target.value as Payment['status'] } : null)}
              required
            >
              <option value="Belum Bayar">Belum Bayar</option>
              <option value="Sebagian">Sebagian</option>
              <option value="Lunas">Lunas</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="bg-text-secondary/20 text-text py-2 px-4 rounded-lg font-medium hover:bg-text-secondary/30 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="bg-primary text-white py-2 px-4 rounded-lg font-medium hover:bg-primary/90 transition-colors shadow-md"
            >
              Simpan Pembayaran
            </button>
          </div>
        </form>
      </Modal>

      {/* Edit Payment Modal */}
      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Pembayaran">
        <form onSubmit={handleEditPayment} className="space-y-4">
          <div>
            <label htmlFor="editPaymentType" className="block text-sm font-medium text-text mb-1">Tipe Pembayaran</label>
            <select
              id="editPaymentType"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPayment?.paymentType || 'Voucher'}
              onChange={(e) => setCurrentPayment(prev => prev ? { ...prev, paymentType: e.target.value as Payment['paymentType'] } : null)}
              required
            >
              <option value="Voucher">Voucher</option>
              <option value="Gaji">Gaji</option>
            </select>
          </div>
          <div>
            <label htmlFor="editReference" className="block text-sm font-medium text-text mb-1">Referensi (No. Voucher / Nama Karyawan)</label>
            <input
              type="text"
              id="editReference"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPayment?.reference || ''}
              onChange={(e) => setCurrentPayment(prev => prev ? { ...prev, reference: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="editAmount" className="block text-sm font-medium text-text mb-1">Jumlah (IDR)</label>
            <input
              type="number"
              id="editAmount"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPayment?.amount || 0}
              onChange={(e) => setCurrentPayment(prev => prev ? { ...prev, amount: parseFloat(e.target.value) } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="editPaymentDate" className="block text-sm font-medium text-text mb-1">Tanggal Pembayaran</label>
            <input
              type="date"
              id="editPaymentDate"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPayment?.paymentDate || ''}
              onChange={(e) => setCurrentPayment(prev => prev ? { ...prev, paymentDate: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="editStatus" className="block text-sm font-medium text-text mb-1">Status Pembayaran</label>
            <select
              id="editStatus"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-2 focus:ring-primary"
              value={currentPayment?.status || 'Belum Bayar'}
              onChange={(e) => setCurrentPayment(prev => prev ? { ...prev, status: e.target.value as Payment['status'] } : null)}
              required
            >
              <option value="Belum Bayar">Belum Bayar</option>
              <option value="Sebagian">Sebagian</option>
              <option value="Lunas">Lunas</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={() => setIsEditModalOpen(false)}
              className="bg-text-secondary/20 text-text py-2 px-4 rounded-lg font-medium hover:bg-text-secondary/30 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="bg-secondary text-white py-2 px-4 rounded-lg font-medium hover:bg-secondary/90 transition-colors shadow-md"
            >
              Update Pembayaran
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="Konfirmasi Hapus Pembayaran" size="sm">
        <p className="text-text mb-6">Apakah Anda yakin ingin menghapus pembayaran referensi <span className="font-semibold">{currentPayment?.reference}</span>?</p>
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setIsDeleteModalOpen(false)}
            className="bg-text-secondary/20 text-text py-2 px-4 rounded-lg font-medium hover:bg-text-secondary/30 transition-colors"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleDeletePayment}
            className="bg-error text-white py-2 px-4 rounded-lg font-medium hover:bg-error/90 transition-colors shadow-md"
          >
            Hapus
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default PaymentProcessing;
