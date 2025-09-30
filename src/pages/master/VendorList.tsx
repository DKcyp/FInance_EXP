import React, { useState } from 'react';
import Modal from '../../components/ui/Modal';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { cn } from '../../lib/utils';

interface Vendor {
  id: string;
  name: string;
  address: string;
  npwp: string;
  contact: string;
}

const initialVendors: Vendor[] = [
  { id: '1', name: 'PT. Maju Jaya', address: 'Jl. Merdeka No. 10', npwp: '12.345.678.9-012.345', contact: '081234567890' },
  { id: '2', name: 'CV. Sejahtera Abadi', address: 'Jl. Damai No. 25', npwp: '98.765.432.1-098.765', contact: '085678901234' },
  { id: '3', name: 'UD. Bersama', address: 'Jl. Indah No. 5', npwp: '11.223.344.5-001.122', contact: '087890123456' },
];

const VendorList = () => {
  const [vendors, setVendors] = useState<Vendor[]>(initialVendors);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [currentVendor, setCurrentVendor] = useState<Vendor | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddVendor = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentVendor) {
      setVendors([...vendors, { ...currentVendor, id: String(vendors.length + 1) }]);
      setIsAddModalOpen(false);
      setCurrentVendor(null);
    }
  };

  const handleEditVendor = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentVendor) {
      setVendors(vendors.map(v => (v.id === currentVendor.id ? currentVendor : v)));
      setIsEditModalOpen(false);
      setCurrentVendor(null);
    }
  };

  const handleDeleteVendor = () => {
    if (currentVendor) {
      setVendors(vendors.filter(v => v.id !== currentVendor.id));
      setIsDeleteModalOpen(false);
      setCurrentVendor(null);
    }
  };

  const filteredVendors = vendors.filter(vendor =>
    vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vendor.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vendor.npwp.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vendor.contact.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-surface rounded-xl shadow-card animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-text">Daftar Vendor</h2>
        <button
          onClick={() => { setCurrentVendor({ id: '', name: '', address: '', npwp: '', contact: '' }); setIsAddModalOpen(true); }}
          className="flex items-center gap-2 bg-primary text-white py-2 px-4 rounded-lg text-base font-medium hover:bg-primary/90 transition-colors shadow-md"
        >
          <Plus className="h-5 w-5" /> Tambah Vendor
        </button>
      </div>

      <div className="mb-4 relative">
        <input
          type="text"
          placeholder="Cari vendor..."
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
                Nama Vendor
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Alamat
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                NPWP
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Kontak
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-text-secondary uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="bg-surface divide-y divide-border">
            {filteredVendors.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-4 text-center text-text-secondary">Tidak ada vendor ditemukan.</td>
              </tr>
            ) : (
              filteredVendors.map((vendor) => (
                <tr key={vendor.id} className="hover:bg-background transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-text">{vendor.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-text-secondary">{vendor.address}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-text-secondary">{vendor.npwp}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-text-secondary">{vendor.contact}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => { setCurrentVendor(vendor); setIsEditModalOpen(true); }}
                      className="text-secondary hover:text-secondary/80 mr-3"
                      aria-label={`Edit ${vendor.name}`}
                    >
                      <Edit className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => { setCurrentVendor(vendor); setIsDeleteModalOpen(true); }}
                      className="text-error hover:text-error/80"
                      aria-label={`Hapus ${vendor.name}`}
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

      {/* Add Vendor Modal */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Tambah Vendor Baru">
        <form onSubmit={handleAddVendor} className="space-y-4">
          <div>
            <label htmlFor="vendorName" className="block text-sm font-medium text-text mb-1">Nama Vendor</label>
            <input
              type="text"
              id="vendorName"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentVendor?.name || ''}
              onChange={(e) => setCurrentVendor(prev => prev ? { ...prev, name: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="vendorAddress" className="block text-sm font-medium text-text mb-1">Alamat</label>
            <input
              type="text"
              id="vendorAddress"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentVendor?.address || ''}
              onChange={(e) => setCurrentVendor(prev => prev ? { ...prev, address: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="vendorNpwp" className="block text-sm font-medium text-text mb-1">NPWP</label>
            <input
              type="text"
              id="vendorNpwp"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentVendor?.npwp || ''}
              onChange={(e) => setCurrentVendor(prev => prev ? { ...prev, npwp: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="vendorContact" className="block text-sm font-medium text-text mb-1">Kontak</label>
            <input
              type="text"
              id="vendorContact"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentVendor?.contact || ''}
              onChange={(e) => setCurrentVendor(prev => prev ? { ...prev, contact: e.target.value } : null)}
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
              Simpan Vendor
            </button>
          </div>
        </form>
      </Modal>

      {/* Edit Vendor Modal */}
      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Vendor">
        <form onSubmit={handleEditVendor} className="space-y-4">
          <div>
            <label htmlFor="editVendorName" className="block text-sm font-medium text-text mb-1">Nama Vendor</label>
            <input
              type="text"
              id="editVendorName"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentVendor?.name || ''}
              onChange={(e) => setCurrentVendor(prev => prev ? { ...prev, name: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="editVendorAddress" className="block text-sm font-medium text-text mb-1">Alamat</label>
            <input
              type="text"
              id="editVendorAddress"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentVendor?.address || ''}
              onChange={(e) => setCurrentVendor(prev => prev ? { ...prev, address: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="editVendorNpwp" className="block text-sm font-medium text-text mb-1">NPWP</label>
            <input
              type="text"
              id="editVendorNpwp"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentVendor?.npwp || ''}
              onChange={(e) => setCurrentVendor(prev => prev ? { ...prev, npwp: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="editVendorContact" className="block text-sm font-medium text-text mb-1">Kontak</label>
            <input
              type="text"
              id="editVendorContact"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentVendor?.contact || ''}
              onChange={(e) => setCurrentVendor(prev => prev ? { ...prev, contact: e.target.value } : null)}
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
              Update Vendor
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="Konfirmasi Hapus Vendor" size="sm">
        <p className="text-text mb-6">Apakah Anda yakin ingin menghapus vendor <span className="font-semibold">{currentVendor?.name}</span>?</p>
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
            onClick={handleDeleteVendor}
            className="bg-error text-white py-2 px-4 rounded-lg font-medium hover:bg-error/90 transition-colors shadow-md"
          >
            Hapus
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default VendorList;
