import React, { useState } from 'react';
import Modal from '../../components/ui/Modal';
import { Plus, Edit, Trash2, Search, BellRing } from 'lucide-react';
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

const initialPPN: PPNItem[] = [
  { id: '1', type: 'Masukan', reference: 'INV-SUP-001', amount: 1250000, transactionDate: '2024-04-10', dueDate: '2024-05-10', status: 'Lunas' },
  { id: '2', type: 'Keluaran', reference: 'INV-CUS-005', amount: 1500000, transactionDate: '2024-04-15', dueDate: '2024-05-15', status: 'Belum Bayar' },
  { id: '3', type: 'Masukan', reference: 'INV-SUP-002', amount: 800000, transactionDate: '2024-05-01', dueDate: '2024-06-01', status: 'Belum Bayar' },
  { id: '4', type: 'Keluaran', reference: 'INV-CUS-006', amount: 2000000, transactionDate: '2024-05-05', dueDate: '2024-06-05', status: 'Terlapor' },
];

const PPNManagement = () => {
  const [ppnItems, setPpnItems] = useState<PPNItem[]>(initialPPN);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [currentPpnItem, setCurrentPpnItem] = useState<PPNItem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value);
  };

  const handleAddPpnItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPpnItem) {
      setPpnItems([...ppnItems, { ...currentPpnItem, id: String(ppnItems.length + 1) }]);
      setIsAddModalOpen(false);
      setCurrentPpnItem(null);
    }
  };

  const handleEditPpnItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPpnItem) {
      setPpnItems(ppnItems.map(item => (item.id === currentPpnItem.id ? currentPpnItem : item)));
      setIsEditModalOpen(false);
      setCurrentPpnItem(null);
    }
  };

  const handleDeletePpnItem = () => {
    if (currentPpnItem) {
      setPpnItems(ppnItems.filter(item => item.id !== currentPpnItem.id));
      setIsDeleteModalOpen(false);
      setCurrentPpnItem(null);
    }
  };

  const filteredPpnItems = ppnItems.filter(item =>
    item.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-surface rounded-xl shadow-card animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-text">Manajemen PPN</h2>
        <button
          onClick={() => { setCurrentPpnItem({ id: '', type: 'Masukan', reference: '', amount: 0, transactionDate: '', dueDate: '', status: 'Belum Bayar' }); setIsAddModalOpen(true); }}
          className="flex items-center gap-2 bg-primary text-white py-2 px-4 rounded-lg text-base font-medium hover:bg-primary/90 transition-colors shadow-md"
        >
          <Plus className="h-5 w-5" /> Input PPN Baru
        </button>
      </div>

      <div className="mb-4 relative">
        <input
          type="text"
          placeholder="Cari PPN..."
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
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-text-secondary uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="bg-surface divide-y divide-border">
            {filteredPpnItems.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-4 text-center text-text-secondary">Tidak ada data PPN ditemukan.</td>
              </tr>
            ) : (
              filteredPpnItems.map((item) => (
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
                      {new Date(item.dueDate) < new Date() && item.status !== 'Lunas' && <BellRing className="h-4 w-4" />}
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
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => { setCurrentPpnItem(item); setIsEditModalOpen(true); }}
                      className="text-secondary hover:text-secondary/80 mr-3"
                      aria-label={`Edit PPN ${item.reference}`}
                    >
                      <Edit className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => { setCurrentPpnItem(item); setIsDeleteModalOpen(true); }}
                      className="text-error hover:text-error/80"
                      aria-label={`Hapus PPN ${item.reference}`}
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

      {/* Add PPN Item Modal */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Input Data PPN Baru">
        <form onSubmit={handleAddPpnItem} className="space-y-4">
          <div>
            <label htmlFor="ppnType" className="block text-sm font-medium text-text mb-1">Tipe PPN</label>
            <select
              id="ppnType"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPpnItem?.type || 'Masukan'}
              onChange={(e) => setCurrentPpnItem(prev => prev ? { ...prev, type: e.target.value as PPNItem['type'] } : null)}
              required
            >
              <option value="Masukan">Masukan</option>
              <option value="Keluaran">Keluaran</option>
            </select>
          </div>
          <div>
            <label htmlFor="ppnReference" className="block text-sm font-medium text-text mb-1">Referensi (No. Invoice)</label>
            <input
              type="text"
              id="ppnReference"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPpnItem?.reference || ''}
              onChange={(e) => setCurrentPpnItem(prev => prev ? { ...prev, reference: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="ppnAmount" className="block text-sm font-medium text-text mb-1">Jumlah (IDR)</label>
            <input
              type="number"
              id="ppnAmount"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPpnItem?.amount || 0}
              onChange={(e) => setCurrentPpnItem(prev => prev ? { ...prev, amount: parseFloat(e.target.value) } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="transactionDate" className="block text-sm font-medium text-text mb-1">Tanggal Transaksi</label>
            <input
              type="date"
              id="transactionDate"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPpnItem?.transactionDate || ''}
              onChange={(e) => setCurrentPpnItem(prev => prev ? { ...prev, transactionDate: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="dueDate" className="block text-sm font-medium text-text mb-1">Tanggal Jatuh Tempo</label>
            <input
              type="date"
              id="dueDate"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPpnItem?.dueDate || ''}
              onChange={(e) => setCurrentPpnItem(prev => prev ? { ...prev, dueDate: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="ppnStatus" className="block text-sm font-medium text-text mb-1">Status PPN</label>
            <select
              id="ppnStatus"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPpnItem?.status || 'Belum Bayar'}
              onChange={(e) => setCurrentPpnItem(prev => prev ? { ...prev, status: e.target.value as PPNItem['status'] } : null)}
              required
            >
              <option value="Belum Bayar">Belum Bayar</option>
              <option value="Sebagian">Sebagian</option>
              <option value="Lunas">Lunas</option>
              <option value="Terlapor">Terlapor</option>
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
              Simpan PPN
            </button>
          </div>
        </form>
      </Modal>

      {/* Edit PPN Item Modal */}
      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Data PPN">
        <form onSubmit={handleEditPpnItem} className="space-y-4">
          <div>
            <label htmlFor="editPpnType" className="block text-sm font-medium text-text mb-1">Tipe PPN</label>
            <select
              id="editPpnType"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPpnItem?.type || 'Masukan'}
              onChange={(e) => setCurrentPpnItem(prev => prev ? { ...prev, type: e.target.value as PPNItem['type'] } : null)}
              required
            >
              <option value="Masukan">Masukan</option>
              <option value="Keluaran">Keluaran</option>
            </select>
          </div>
          <div>
            <label htmlFor="editPpnReference" className="block text-sm font-medium text-text mb-1">Referensi (No. Invoice)</label>
            <input
              type="text"
              id="editPpnReference"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPpnItem?.reference || ''}
              onChange={(e) => setCurrentPpnItem(prev => prev ? { ...prev, reference: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="editPpnAmount" className="block text-sm font-medium text-text mb-1">Jumlah (IDR)</label>
            <input
              type="number"
              id="editPpnAmount"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPpnItem?.amount || 0}
              onChange={(e) => setCurrentPpnItem(prev => prev ? { ...prev, amount: parseFloat(e.target.value) } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="editTransactionDate" className="block text-sm font-medium text-text mb-1">Tanggal Transaksi</label>
            <input
              type="date"
              id="editTransactionDate"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPpnItem?.transactionDate || ''}
              onChange={(e) => setCurrentPpnItem(prev => prev ? { ...prev, transactionDate: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="editDueDate" className="block text-sm font-medium text-text mb-1">Tanggal Jatuh Tempo</label>
            <input
              type="date"
              id="editDueDate"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPpnItem?.dueDate || ''}
              onChange={(e) => setCurrentPpnItem(prev => prev ? { ...prev, dueDate: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="editPpnStatus" className="block text-sm font-medium text-text mb-1">Status PPN</label>
            <select
              id="editPpnStatus"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPpnItem?.status || 'Belum Bayar'}
              onChange={(e) => setCurrentPpnItem(prev => prev ? { ...prev, status: e.target.value as PPNItem['status'] } : null)}
              required
            >
              <option value="Belum Bayar">Belum Bayar</option>
              <option value="Sebagian">Sebagian</option>
              <option value="Lunas">Lunas</option>
              <option value="Terlapor">Terlapor</option>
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
              Update PPN
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="Konfirmasi Hapus Data PPN" size="sm">
        <p className="text-text mb-6">Apakah Anda yakin ingin menghapus data PPN referensi <span className="font-semibold">{currentPpnItem?.reference}</span>?</p>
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
            onClick={handleDeletePpnItem}
            className="bg-error text-white py-2 px-4 rounded-lg font-medium hover:bg-error/90 transition-colors shadow-md"
          >
            Hapus
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default PPNManagement;
