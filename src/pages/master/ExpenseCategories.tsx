import React, { useState } from 'react';
import Modal from '../../components/ui/Modal';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { cn } from '../../lib/utils';

interface ExpenseCategory {
  id: string;
  name: string;
  description: string;
}

const initialExpenseCategories: ExpenseCategory[] = [
  { id: '1', name: 'Operasional', description: 'Biaya listrik, air, internet, sewa kantor.' },
  { id: '2', name: 'Marketing', description: 'Biaya iklan, promosi, event.' },
  { id: '3', name: 'HR & Payroll', description: 'Gaji karyawan, tunjangan, pelatihan.' },
  { id: '4', name: 'Maintenance', description: 'Perbaikan aset, perawatan gedung.' },
];

const ExpenseCategories = () => {
  const [categories, setCategories] = useState<ExpenseCategory[]>(initialExpenseCategories);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<ExpenseCategory | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentCategory) {
      setCategories([...categories, { ...currentCategory, id: String(categories.length + 1) }]);
      setIsAddModalOpen(false);
      setCurrentCategory(null);
    }
  };

  const handleEditCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentCategory) {
      setCategories(categories.map(c => (c.id === currentCategory.id ? currentCategory : c)));
      setIsEditModalOpen(false);
      setCurrentCategory(null);
    }
  };

  const handleDeleteCategory = () => {
    if (currentCategory) {
      setCategories(categories.filter(c => c.id !== currentCategory.id));
      setIsDeleteModalOpen(false);
      setCurrentCategory(null);
    }
  };

  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    category.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-surface rounded-xl shadow-card animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-text">Kategori Biaya</h2>
        <button
          onClick={() => { setCurrentCategory({ id: '', name: '', description: '' }); setIsAddModalOpen(true); }}
          className="flex items-center gap-2 bg-primary text-white py-2 px-4 rounded-lg text-base font-medium hover:bg-primary/90 transition-colors shadow-md"
        >
          <Plus className="h-5 w-5" /> Tambah Kategori
        </button>
      </div>

      <div className="mb-4 relative">
        <input
          type="text"
          placeholder="Cari kategori..."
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
                Nama Kategori
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Deskripsi
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-text-secondary uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="bg-surface divide-y divide-border">
            {filteredCategories.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-6 py-4 text-center text-text-secondary">Tidak ada kategori ditemukan.</td>
              </tr>
            ) : (
              filteredCategories.map((category) => (
                <tr key={category.id} className="hover:bg-background transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-text">{category.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-text-secondary">{category.description}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => { setCurrentCategory(category); setIsEditModalOpen(true); }}
                      className="text-secondary hover:text-secondary/80 mr-3"
                      aria-label={`Edit ${category.name}`}
                    >
                      <Edit className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => { setCurrentCategory(category); setIsDeleteModalOpen(true); }}
                      className="text-error hover:text-error/80"
                      aria-label={`Hapus ${category.name}`}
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

      {/* Add Category Modal */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Tambah Kategori Biaya Baru">
        <form onSubmit={handleAddCategory} className="space-y-4">
          <div>
            <label htmlFor="categoryName" className="block text-sm font-medium text-text mb-1">Nama Kategori</label>
            <input
              type="text"
              id="categoryName"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentCategory?.name || ''}
              onChange={(e) => setCurrentCategory(prev => prev ? { ...prev, name: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="categoryDescription" className="block text-sm font-medium text-text mb-1">Deskripsi</label>
            <textarea
              id="categoryDescription"
              rows={3}
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentCategory?.description || ''}
              onChange={(e) => setCurrentCategory(prev => prev ? { ...prev, description: e.target.value } : null)}
            ></textarea>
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
              Simpan Kategori
            </button>
          </div>
        </form>
      </Modal>

      {/* Edit Category Modal */}
      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Kategori Biaya">
        <form onSubmit={handleEditCategory} className="space-y-4">
          <div>
            <label htmlFor="editCategoryName" className="block text-sm font-medium text-text mb-1">Nama Kategori</label>
            <input
              type="text"
              id="editCategoryName"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentCategory?.name || ''}
              onChange={(e) => setCurrentCategory(prev => prev ? { ...prev, name: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="editCategoryDescription" className="block text-sm font-medium text-text mb-1">Deskripsi</label>
            <textarea
              id="editCategoryDescription"
              rows={3}
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentCategory?.description || ''}
              onChange={(e) => setCurrentCategory(prev => prev ? { ...prev, description: e.target.value } : null)}
            ></textarea>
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
              Update Kategori
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="Konfirmasi Hapus Kategori" size="sm">
        <p className="text-text mb-6">Apakah Anda yakin ingin menghapus kategori <span className="font-semibold">{currentCategory?.name}</span>?</p>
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
            onClick={handleDeleteCategory}
            className="bg-error text-white py-2 px-4 rounded-lg font-medium hover:bg-error/90 transition-colors shadow-md"
          >
            Hapus
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default ExpenseCategories;
