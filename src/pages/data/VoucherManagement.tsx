import React, { useState } from 'react';
import Modal from '../../components/ui/Modal';
import { Plus, Edit, Trash2, Search, UploadCloud, FileText } from 'lucide-react';
import { cn } from '../../lib/utils';

interface Voucher {
  id: string;
  voucherNumber: string;
  date: string;
  amount: number;
  category: string;
  status: 'Draft' | 'PTJ' | 'Approved' | 'Paid' | 'Rejected';
  description: string;
  documentUrl?: string;
}

const initialVouchers: Voucher[] = [
  { id: '1', voucherNumber: 'VCR-001', date: '2024-05-01', amount: 1000000, category: 'Operasional', status: 'Approved', description: 'Pembayaran listrik bulan April', documentUrl: '#' },
  { id: '2', voucherNumber: 'VCR-002', date: '2024-05-05', amount: 5000000, category: 'Vendor', status: 'Paid', description: 'Pembayaran invoice Vendor A', documentUrl: '#' },
  { id: '3', voucherNumber: 'VCR-003', date: '2024-05-10', amount: 2500000, category: 'Gaji', status: 'Draft', description: 'Gaji karyawan bulan Mei', documentUrl: '#' },
  { id: '4', voucherNumber: 'VCR-004', date: '2024-05-12', amount: 1500000, category: 'Marketing', status: 'PTJ', description: 'Biaya iklan digital', documentUrl: '#' },
];

const VoucherManagement = () => {
  const [vouchers, setVouchers] = useState<Voucher[]>(initialVouchers);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [currentVoucher, setCurrentVoucher] = useState<Voucher | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
    } else {
      setSelectedFile(null);
    }
  };

  const handleAddVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentVoucher) {
      const newVoucher = {
        ...currentVoucher,
        id: String(vouchers.length + 1),
        documentUrl: selectedFile ? URL.createObjectURL(selectedFile) : undefined,
      };
      setVouchers([...vouchers, newVoucher]);
      setIsAddModalOpen(false);
      setCurrentVoucher(null);
      setSelectedFile(null);
    }
  };

  const handleEditVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentVoucher) {
      const updatedVoucher = {
        ...currentVoucher,
        documentUrl: selectedFile ? URL.createObjectURL(selectedFile) : currentVoucher.documentUrl,
      };
      setVouchers(vouchers.map(v => (v.id === updatedVoucher.id ? updatedVoucher : v)));
      setIsEditModalOpen(false);
      setCurrentVoucher(null);
      setSelectedFile(null);
    }
  };

  const handleDeleteVoucher = () => {
    if (currentVoucher) {
      setVouchers(vouchers.filter(v => v.id !== currentVoucher.id));
      setIsDeleteModalOpen(false);
      setCurrentVoucher(null);
    }
  };

  const filteredVouchers = vouchers.filter(voucher =>
    voucher.voucherNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    voucher.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    voucher.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
    voucher.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-surface rounded-xl shadow-card animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-text">Manajemen Voucher</h2>
        <button
          onClick={() => {
            setCurrentVoucher({ id: '', voucherNumber: '', date: '', amount: 0, category: '', status: 'Draft', description: '' });
            setSelectedFile(null);
            setIsAddModalOpen(true);
          }}
          className="flex items-center gap-2 bg-primary text-white py-2 px-4 rounded-lg text-base font-medium hover:bg-primary/90 transition-colors shadow-md"
        >
          <Plus className="h-5 w-5" /> Buat Voucher Baru
        </button>
      </div>

      <div className="mb-4 relative">
        <input
          type="text"
          placeholder="Cari voucher..."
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
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Deskripsi
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Dokumen
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-text-secondary uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="bg-surface divide-y divide-border">
            {filteredVouchers.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-6 py-4 text-center text-text-secondary">Tidak ada voucher ditemukan.</td>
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
                  <td className="px-6 py-4 text-text-secondary max-w-xs truncate">{voucher.description}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {voucher.documentUrl ? (
                      <a href={voucher.documentUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1">
                        <FileText className="h-4 w-4" /> Lihat
                      </a>
                    ) : (
                      <span className="text-text-secondary">N/A</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => { setCurrentVoucher(voucher); setIsEditModalOpen(true); }}
                      className="text-secondary hover:text-secondary/80 mr-3"
                      aria-label={`Edit ${voucher.voucherNumber}`}
                    >
                      <Edit className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => { setCurrentVoucher(voucher); setIsDeleteModalOpen(true); }}
                      className="text-error hover:text-error/80"
                      aria-label={`Hapus ${voucher.voucherNumber}`}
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

      {/* Add Voucher Modal */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Buat Voucher Baru" size="lg">
        <form onSubmit={handleAddVoucher} className="space-y-4">
          <div>
            <label htmlFor="voucherNumber" className="block text-sm font-medium text-text mb-1">Nomor Voucher</label>
            <input
              type="text"
              id="voucherNumber"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentVoucher?.voucherNumber || ''}
              onChange={(e) => setCurrentVoucher(prev => prev ? { ...prev, voucherNumber: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-text mb-1">Tanggal</label>
            <input
              type="date"
              id="date"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentVoucher?.date || ''}
              onChange={(e) => setCurrentVoucher(prev => prev ? { ...prev, date: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-text mb-1">Jumlah (IDR)</label>
            <input
              type="number"
              id="amount"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentVoucher?.amount || 0}
              onChange={(e) => setCurrentVoucher(prev => prev ? { ...prev, amount: parseFloat(e.target.value) } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-text mb-1">Kategori</label>
            <select
              id="category"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentVoucher?.category || ''}
              onChange={(e) => setCurrentVoucher(prev => prev ? { ...prev, category: e.target.value } : null)}
              required
            >
              <option value="">Pilih Kategori</option>
              <option value="Vendor">Vendor</option>
              <option value="Gaji">Gaji</option>
              <option value="Operasional">Operasional</option>
              <option value="Marketing">Marketing</option>
              <option value="Maintenance">Maintenance</option>
            </select>
          </div>
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-text mb-1">Status Voucher</label>
            <select
              id="status"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentVoucher?.status || 'Draft'}
              onChange={(e) => setCurrentVoucher(prev => prev ? { ...prev, status: e.target.value as Voucher['status'] } : null)}
              required
            >
              <option value="Draft">Draft</option>
              <option value="PTJ">PTJ</option>
              <option value="Approved">Approved</option>
              <option value="Paid">Paid</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-text mb-1">Deskripsi</label>
            <textarea
              id="description"
              rows={3}
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentVoucher?.description || ''}
              onChange={(e) => setCurrentVoucher(prev => prev ? { ...prev, description: e.target.value } : null)}
            ></textarea>
          </div>
          <div>
            <label htmlFor="documentUpload" className="block text-sm font-medium text-text mb-1">Upload Dokumen Pendukung</label>
            <div className="flex items-center justify-center w-full">
              <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-border border-dashed rounded-lg cursor-pointer bg-background hover:bg-background/70 transition-colors">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <UploadCloud className="w-8 h-8 mb-3 text-text-secondary" />
                  <p className="mb-2 text-sm text-text-secondary"><span className="font-semibold">Klik untuk upload</span> atau drag and drop</p>
                  <p className="text-xs text-text-secondary">PDF, DOCX, JPG, PNG (MAX. 5MB)</p>
                </div>
                <input id="dropzone-file" type="file" className="hidden" onChange={handleFileChange} />
              </label>
            </div>
            {selectedFile && <p className="text-sm text-text-secondary mt-2">File terpilih: {selectedFile.name}</p>}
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
              Simpan Voucher
            </button>
          </div>
        </form>
      </Modal>

      {/* Edit Voucher Modal */}
      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Voucher" size="lg">
        <form onSubmit={handleEditVoucher} className="space-y-4">
          <div>
            <label htmlFor="editVoucherNumber" className="block text-sm font-medium text-text mb-1">Nomor Voucher</label>
            <input
              type="text"
              id="editVoucherNumber"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentVoucher?.voucherNumber || ''}
              onChange={(e) => setCurrentVoucher(prev => prev ? { ...prev, voucherNumber: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="editDate" className="block text-sm font-medium text-text mb-1">Tanggal</label>
            <input
              type="date"
              id="editDate"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentVoucher?.date || ''}
              onChange={(e) => setCurrentVoucher(prev => prev ? { ...prev, date: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="editAmount" className="block text-sm font-medium text-text mb-1">Jumlah (IDR)</label>
            <input
              type="number"
              id="editAmount"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentVoucher?.amount || 0}
              onChange={(e) => setCurrentVoucher(prev => prev ? { ...prev, amount: parseFloat(e.target.value) } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="editCategory" className="block text-sm font-medium text-text mb-1">Kategori</label>
            <select
              id="editCategory"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentVoucher?.category || ''}
              onChange={(e) => setCurrentVoucher(prev => prev ? { ...prev, category: e.target.value } : null)}
              required
            >
              <option value="">Pilih Kategori</option>
              <option value="Vendor">Vendor</option>
              <option value="Gaji">Gaji</option>
              <option value="Operasional">Operasional</option>
              <option value="Marketing">Marketing</option>
              <option value="Maintenance">Maintenance</option>
            </select>
          </div>
          <div>
            <label htmlFor="editStatus" className="block text-sm font-medium text-text mb-1">Status Voucher</label>
            <select
              id="editStatus"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentVoucher?.status || 'Draft'}
              onChange={(e) => setCurrentVoucher(prev => prev ? { ...prev, status: e.target.value as Voucher['status'] } : null)}
              required
            >
              <option value="Draft">Draft</option>
              <option value="PTJ">PTJ</option>
              <option value="Approved">Approved</option>
              <option value="Paid">Paid</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
          <div>
            <label htmlFor="editDescription" className="block text-sm font-medium text-text mb-1">Deskripsi</label>
            <textarea
              id="editDescription"
              rows={3}
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentVoucher?.description || ''}
              onChange={(e) => setCurrentVoucher(prev => prev ? { ...prev, description: e.target.value } : null)}
            ></textarea>
          </div>
          <div>
            <label htmlFor="editDocumentUpload" className="block text-sm font-medium text-text mb-1">Upload Dokumen Baru (Opsional)</label>
            <div className="flex items-center justify-center w-full">
              <label htmlFor="edit-dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-border border-dashed rounded-lg cursor-pointer bg-background hover:bg-background/70 transition-colors">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <UploadCloud className="w-8 h-8 mb-3 text-text-secondary" />
                  <p className="mb-2 text-sm text-text-secondary"><span className="font-semibold">Klik untuk upload</span> atau drag and drop</p>
                  <p className="text-xs text-text-secondary">PDF, DOCX, JPG, PNG (MAX. 5MB)</p>
                </div>
                <input id="edit-dropzone-file" type="file" className="hidden" onChange={handleFileChange} />
              </label>
            </div>
            {selectedFile && <p className="text-sm text-text-secondary mt-2">File terpilih: {selectedFile.name}</p>}
            {!selectedFile && currentVoucher?.documentUrl && (
              <p className="text-sm text-text-secondary mt-2">Dokumen saat ini: <a href={currentVoucher.documentUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Lihat Dokumen</a></p>
            )}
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
              Update Voucher
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="Konfirmasi Hapus Voucher" size="sm">
        <p className="text-text mb-6">Apakah Anda yakin ingin menghapus voucher <span className="font-semibold">{currentVoucher?.voucherNumber}</span>?</p>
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
            onClick={handleDeleteVoucher}
            className="bg-error text-white py-2 px-4 rounded-lg font-medium hover:bg-error/90 transition-colors shadow-md"
          >
            Hapus
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default VoucherManagement;
