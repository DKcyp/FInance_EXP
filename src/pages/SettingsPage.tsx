import React from 'react';

const SettingsPage = () => {
  return (
    <div className="p-6 bg-surface rounded-xl shadow-card">
      <h2 className="text-2xl font-semibold text-text mb-4">Pengaturan</h2>
      <p className="text-text-secondary">Halaman ini untuk mengelola pengaturan aplikasi dan akun pengguna.</p>
      {/* Placeholder for settings options */}
      <div className="mt-6 p-4 border border-border rounded-lg bg-background text-text-secondary">
        <p>Opsi pengaturan akan muncul di sini.</p>
        <ul className="list-disc list-inside mt-2">
          <li>Profil Pengguna</li>
          <li>Keamanan & Privasi</li>
          <li>Notifikasi</li>
          <li>Integrasi</li>
        </ul>
      </div>
    </div>
  );
};

export default SettingsPage;
