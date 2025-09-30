import React, { useState } from 'react';
import Modal from '../../components/ui/Modal';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { cn } from '../../lib/utils';

interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  balance: number;
}

const initialBankAccounts: BankAccount[] = [
  { id: '1', bankName: 'Bank Central Asia (BCA)', accountNumber: '1234567890', accountHolder: 'PT. Global Finance', balance: 150000000 },
  { id: '2', bankName: 'Bank Mandiri', accountNumber: '0987654321', accountHolder: 'PT. Global Finance', balance: 75000000 },
  { id: '3', bankName: 'Bank Negara Indonesia (BNI)', accountNumber: '1122334455', accountHolder: 'PT. Global Finance', balance: 50000000 },
];

const BankAccounts = () => {
  const [accounts, setAccounts] = useState<BankAccount[]>(initialBankAccounts);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [currentAccount, setCurrentAccount] = useState<BankAccount | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value);
  };

  const handleAddAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentAccount) {
      setAccounts([...accounts, { ...currentAccount, id: String(accounts.length + 1) }]);
      setIsAddModalOpen(false);
      setCurrentAccount(null);
    }
  };

  const handleEditAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentAccount) {
      setAccounts(accounts.map(a => (a.id === currentAccount.id ? currentAccount : a)));
      setIsEditModalOpen(false);
      setCurrentAccount(null);
    }
  };

  const handleDeleteAccount = () => {
    if (currentAccount) {
      setAccounts(accounts.filter(a => a.id !== currentAccount.id));
      setIsDeleteModalOpen(false);
      setCurrentAccount(null);
    }
  };

  const filteredAccounts = accounts.filter(account =>
    account.bankName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    account.accountNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    account.accountHolder.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-surface rounded-xl shadow-card animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-text">Rekening/Bank</h2>
        <button
          onClick={() => { setCurrentAccount({ id: '', bankName: '', accountNumber: '', accountHolder: '', balance: 0 }); setIsAddModalOpen(true); }}
          className="flex items-center gap-2 bg-primary text-white py-2 px-4 rounded-lg text-base font-medium hover:bg-primary/90 transition-colors shadow-md"
        >
          <Plus className="h-5 w-5" /> Tambah Rekening
        </button>
      </div>

      <div className="mb-4 relative">
        <input
          type="text"
          placeholder="Cari rekening..."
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
                Nama Bank
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Nomor Rekening
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Nama Pemilik
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Saldo
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-text-secondary uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="bg-surface divide-y divide-border">
            {filteredAccounts.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-4 text-center text-text-secondary">Tidak ada rekening ditemukan.</td>
              </tr>
            ) : (
              filteredAccounts.map((account) => (
                <tr key={account.id} className="hover:bg-background transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-text">{account.bankName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-text-secondary">{account.accountNumber}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-text-secondary">{account.accountHolder}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-text">{formatCurrency(account.balance)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => { setCurrentAccount(account); setIsEditModalOpen(true); }}
                      className="text-secondary hover:text-secondary/80 mr-3"
                      aria-label={`Edit ${account.bankName}`}
                    >
                      <Edit className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => { setCurrentAccount(account); setIsDeleteModalOpen(true); }}
                      className="text-error hover:text-error/80"
                      aria-label={`Hapus ${account.bankName}`}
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

      {/* Add Account Modal */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Tambah Rekening Bank Baru">
        <form onSubmit={handleAddAccount} className="space-y-4">
          <div>
            <label htmlFor="bankName" className="block text-sm font-medium text-text mb-1">Nama Bank</label>
            <input
              type="text"
              id="bankName"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentAccount?.bankName || ''}
              onChange={(e) => setCurrentAccount(prev => prev ? { ...prev, bankName: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="accountNumber" className="block text-sm font-medium text-text mb-1">Nomor Rekening</label>
            <input
              type="text"
              id="accountNumber"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentAccount?.accountNumber || ''}
              onChange={(e) => setCurrentAccount(prev => prev ? { ...prev, accountNumber: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="accountHolder" className="block text-sm font-medium text-text mb-1">Nama Pemilik Rekening</label>
            <input
              type="text"
              id="accountHolder"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentAccount?.accountHolder || ''}
              onChange={(e) => setCurrentAccount(prev => prev ? { ...prev, accountHolder: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="balance" className="block text-sm font-medium text-text mb-1">Saldo Awal (IDR)</label>
            <input
              type="number"
              id="balance"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentAccount?.balance || 0}
              onChange={(e) => setCurrentAccount(prev => prev ? { ...prev, balance: parseFloat(e.target.value) } : null)}
              required
            />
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
              Simpan Rekening
            </button>
          </div>
        </form>
      </Modal>

      {/* Edit Account Modal */}
      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Rekening Bank">
        <form onSubmit={handleEditAccount} className="space-y-4">
          <div>
            <label htmlFor="editBankName" className="block text-sm font-medium text-text mb-1">Nama Bank</label>
            <input
              type="text"
              id="editBankName"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentAccount?.bankName || ''}
              onChange={(e) => setCurrentAccount(prev => prev ? { ...prev, bankName: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="editAccountNumber" className="block text-sm font-medium text-text mb-1">Nomor Rekening</label>
            <input
              type="text"
              id="editAccountNumber"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentAccount?.accountNumber || ''}
              onChange={(e) => setCurrentAccount(prev => prev ? { ...prev, accountNumber: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="editAccountHolder" className="block text-sm font-medium text-text mb-1">Nama Pemilik Rekening</label>
            <input
              type="text"
              id="editAccountHolder"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentAccount?.accountHolder || ''}
              onChange={(e) => setCurrentAccount(prev => prev ? { ...prev, accountHolder: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="editBalance" className="block text-sm font-medium text-text mb-1">Saldo (IDR)</label>
            <input
              type="number"
              id="editBalance"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentAccount?.balance || 0}
              onChange={(e) => setCurrentAccount(prev => prev ? { ...prev, balance: parseFloat(e.target.value) } : null)}
              required
            />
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
              Update Rekening
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="Konfirmasi Hapus Rekening" size="sm">
        <p className="text-text mb-6">Apakah Anda yakin ingin menghapus rekening <span className="font-semibold">{currentAccount?.bankName} - {currentAccount?.accountNumber}</span>?</p>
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
            onClick={handleDeleteAccount}
            className="bg-error text-white py-2 px-4 rounded-lg font-medium hover:bg-error/90 transition-colors shadow-md"
          >
            Hapus
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default BankAccounts;
