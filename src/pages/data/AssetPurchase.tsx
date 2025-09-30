import React, { useState } from 'react';
import Modal from '../../components/ui/Modal';
import { Plus, Edit, Trash2, Search, UploadCloud, FileText } from 'lucide-react';
import { cn } from '../../lib/utils';

interface AssetPurchaseItem {
  id: string;
  assetName: string;
  vendor: string;
  price: number;
  purchaseDate: string;
  status: 'Baru' | 'Digunakan' | 'Maintenance' | 'Rusak';
  documentUrl?: string;
}

const initialAssetPurchases: AssetPurchaseItem[] = [
  { id: '1', assetName: 'Laptop Dell XPS 15', vendor: 'PT. Tech Solutions', price: 25000000, purchaseDate: '2023-01-15', status: 'Digunakan', documentUrl: '#' },
  { id: '2', assetName: 'Meja Kantor Ergonomis', vendor: 'CV. Furni Modern', price: 3500000, purchaseDate: '2023-02-20', status: 'Baru', documentUrl: '#' },
  { id: '3', assetName: 'Printer Laserjet HP', vendor: 'UD. Office Supplies', price: 7000000, purchaseDate: '2023-03-10', status: 'Maintenance', documentUrl: '#' },
];

const AssetPurchase = () => {
  const [purchases, setPurchases] = useState<AssetPurchaseItem[]>(initialAssetPurchases);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [currentPurchase, setCurrentPurchase] = useState<AssetPurchaseItem | null>(null);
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

  const handleAddPurchase = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPurchase) {
      const newPurchase = {
        ...currentPurchase,
        id: String(purchases.length + 1),
        documentUrl: selectedFile ? URL.createObjectURL(selectedFile) : undefined, // Placeholder for actual upload
      };
      setPurchases([...purchases, newPurchase]);
      setIsAddModalOpen(false);
      setCurrentPurchase(null);
      setSelectedFile(null);
    }
  };

  const handleEditPurchase = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPurchase) {
      const updatedPurchase = {
        ...currentPurchase,
        documentUrl: selectedFile ? URL.createObjectURL(selectedFile) : currentPurchase.documentUrl, // Keep existing if no new file
      };
      setPurchases(purchases.map(p => (p.id === updatedPurchase.id ? updatedPurchase : p)));
      setIsEditModalOpen(false);
      setCurrentPurchase(null);
      setSelectedFile(null);
    }
  };

  const handleDeletePurchase = () => {
    if (currentPurchase) {
      setPurchases(purchases.filter(p => p.id !== currentPurchase.id));
      setIsDeleteModalOpen(false);
      setCurrentPurchase(null);
    }
  };

  const filteredPurchases = purchases.filter(purchase =>
    purchase.assetName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    purchase.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
    purchase.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-surface rounded-xl shadow-card animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-text">Pembelian Asset</h2>
        <button
          onClick={() => {
            setCurrentPurchase({ id: '', assetName: '', vendor: '', price: 0, purchaseDate: '', status: 'Baru' });
            setSelectedFile(null);
            setIsAddModalOpen(true);
          }}
          className="flex items-center gap-2 bg-primary text-white py-2 px-4 rounded-lg text-base font-medium hover:bg-primary/90 transition-colors shadow-md"
        >
          <Plus className="h-5 w-5" /> Tambah Pembelian
        </button>
      </div>

      <div className="mb-4 relative">
        <input
          type="text"
          placeholder="Cari pembelian asset..."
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
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Dokumen
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-text-secondary uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="bg-surface divide-y divide-border">
            {filteredPurchases.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-4 text-center text-text-secondary">Tidak ada pembelian asset ditemukan.</td>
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
                  <td className="px-6 py-4 whitespace-nowrap">
                    {purchase.documentUrl ? (
                      <a href={purchase.documentUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1">
                        <FileText className="h-4 w-4" /> Lihat
                      </a>
                    ) : (
                      <span className="text-text-secondary">N/A</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => { setCurrentPurchase(purchase); setIsEditModalOpen(true); }}
                      className="text-secondary hover:text-secondary/80 mr-3"
                      aria-label={`Edit ${purchase.assetName}`}
                    >
                      <Edit className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => { setCurrentPurchase(purchase); setIsDeleteModalOpen(true); }}
                      className="text-error hover:text-error/80"
                      aria-label={`Hapus ${purchase.assetName}`}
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

      {/* Add Purchase Modal */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Tambah Pembelian Asset Baru" size="lg">
        <form onSubmit={handleAddPurchase} className="space-y-4">
          <div>
            <label htmlFor="assetName" className="block text-sm font-medium text-text mb-1">Nama Asset</label>
            <input
              type="text"
              id="assetName"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPurchase?.assetName || ''}
              onChange={(e) => setCurrentPurchase(prev => prev ? { ...prev, assetName: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="vendor" className="block text-sm font-medium text-text mb-1">Vendor</label>
            <input
              type="text"
              id="vendor"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPurchase?.vendor || ''}
              onChange={(e) => setCurrentPurchase(prev => prev ? { ...prev, vendor: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-text mb-1">Harga (IDR)</label>
            <input
              type="number"
              id="price"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPurchase?.price || 0}
              onChange={(e) => setCurrentPurchase(prev => prev ? { ...prev, price: parseFloat(e.target.value) } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="purchaseDate" className="block text-sm font-medium text-text mb-1">Tanggal Pembelian</label>
            <input
              type="date"
              id="purchaseDate"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPurchase?.purchaseDate || ''}
              onChange={(e) => setCurrentPurchase(prev => prev ? { ...prev, purchaseDate: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-text mb-1">Status Asset</label>
            <select
              id="status"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPurchase?.status || 'Baru'}
              onChange={(e) => setCurrentPurchase(prev => prev ? { ...prev, status: e.target.value as AssetPurchaseItem['status'] } : null)}
              required
            >
              <option value="Baru">Baru</option>
              <option value="Digunakan">Digunakan</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Rusak">Rusak</option>
            </select>
          </div>
          <div>
            <label htmlFor="documentUpload" className="block text-sm font-medium text-text mb-1">Upload Dokumen (Faktur/Nota)</label>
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
              Simpan Pembelian
            </button>
          </div>
        </form>
      </Modal>

      {/* Edit Purchase Modal */}
      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Pembelian Asset" size="lg">
        <form onSubmit={handleEditPurchase} className="space-y-4">
          <div>
            <label htmlFor="editAssetName" className="block text-sm font-medium text-text mb-1">Nama Asset</label>
            <input
              type="text"
              id="editAssetName"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPurchase?.assetName || ''}
              onChange={(e) => setCurrentPurchase(prev => prev ? { ...prev, assetName: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="editVendor" className="block text-sm font-medium text-text mb-1">Vendor</label>
            <input
              type="text"
              id="editVendor"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPurchase?.vendor || ''}
              onChange={(e) => setCurrentPurchase(prev => prev ? { ...prev, vendor: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="editPrice" className="block text-sm font-medium text-text mb-1">Harga (IDR)</label>
            <input
              type="number"
              id="editPrice"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPurchase?.price || 0}
              onChange={(e) => setCurrentPurchase(prev => prev ? { ...prev, price: parseFloat(e.target.value) } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="editPurchaseDate" className="block text-sm font-medium text-text mb-1">Tanggal Pembelian</label>
            <input
              type="date"
              id="editPurchaseDate"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPurchase?.purchaseDate || ''}
              onChange={(e) => setCurrentPurchase(prev => prev ? { ...prev, purchaseDate: e.target.value } : null)}
              required
            />
          </div>
          <div>
            <label htmlFor="editStatus" className="block text-sm font-medium text-text mb-1">Status Asset</label>
            <select
              id="editStatus"
              className="w-full p-2 rounded-lg bg-background border border-border text-text focus:outline-none focus:ring-2 focus:ring-primary"
              value={currentPurchase?.status || 'Baru'}
              onChange={(e) => setCurrentPurchase(prev => prev ? { ...prev, status: e.target.value as AssetPurchaseItem['status'] } : null)}
              required
            >
              <option value="Baru">Baru</option>
              <option value="Digunakan">Digunakan</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Rusak">Rusak</option>
            </select>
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
            {!selectedFile && currentPurchase?.documentUrl && (
              <p className="text-sm text-text-secondary mt-2">Dokumen saat ini: <a href={currentPurchase.documentUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Lihat Dokumen</a></p>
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
              Update Pembelian
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="Konfirmasi Hapus Pembelian" size="sm">
        <p className="text-text mb-6">Apakah Anda yakin ingin menghapus pembelian asset <span className="font-semibold">{currentPurchase?.assetName}</span>?</p>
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
            onClick={handleDeletePurchase}
            className="bg-error text-white py-2 px-4 rounded-lg font-medium hover:bg-error/90 transition-colors shadow-md"
          >
            Hapus
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default AssetPurchase;
