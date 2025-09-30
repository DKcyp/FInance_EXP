import SummaryCard from '../components/ui/SummaryCard';
import { Wallet, TrendingUp, Users, ShoppingCart, BarChart, LineChart, Clock, FileText, Percent, ClipboardList } from 'lucide-react'; // Added ClipboardList
import {
  ResponsiveContainer,
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart as RechartsLineChart,
  Line,
} from 'recharts';
import { cn } from '../lib/utils'; // Ensure cn utility is imported if used

const DashboardPage = () => {
  const summaryData = [
    {
      title: "Voucher Draft",
      value: "12",
      change: "+2 dari bulan lalu",
      changeType: "positive",
      icon: Wallet,
      iconBgColor: "bg-primary",
    },
    {
      title: "Voucher Approved",
      value: "86",
      change: "+5 dari bulan lalu",
      changeType: "positive",
      icon: TrendingUp,
      iconBgColor: "bg-secondary",
    },
    {
      title: "Voucher Paid",
      value: "1,204",
      change: "-1 dari bulan lalu",
      changeType: "negative",
      icon: Users,
      iconBgColor: "bg-accent",
    },
    {
      title: "Voucher Ditolak",
      value: "3",
      change: "+0 dari bulan lalu",
      changeType: "neutral",
      icon: ShoppingCart,
      iconBgColor: "bg-error",
    },
  ];

  const assetPurchaseData = [
    { name: 'Jan', value: 300 },
    { name: 'Feb', value: 450 },
    { name: 'Mar', value: 200 },
    { name: 'Apr', value: 500 },
    { name: 'May', value: 350 },
    { name: 'Jun', value: 600 },
  ];

  const salesOverviewData = [
    { name: 'Jan', sales: 400, profit: 240 },
    { name: 'Feb', sales: 300, profit: 139 },
    { name: 'Mar', sales: 200, profit: 980 },
    { name: 'Apr', sales: 278, profit: 390 },
    { name: 'May', sales: 189, profit: 480 },
    { name: 'Jun', sales: 239, profit: 380 },
    { name: 'Jul', sales: 349, profit: 430 },
  ];

  const paymentSummary = [
    { type: 'Gaji', amount: 'Rp 50.000.000', status: 'Lunas', color: 'text-success' },
    { type: 'Vendor A', amount: 'Rp 15.000.000', status: 'Jatuh Tempo', color: 'text-error' },
    { type: 'Pajak PPh', amount: 'Rp 5.000.000', status: 'Belum Bayar', color: 'text-warning' },
  ];

  const ppnStatus = [
    { type: 'PPN Masukan', value: 'Rp 12.500.000', status: 'Terbayar', color: 'text-success' },
    { type: 'PPN Keluaran', value: 'Rp 15.000.000', status: 'Belum Lapor', color: 'text-error' },
  ];

  const reminders = [
    { id: 1, text: 'Tagihan listrik jatuh tempo 25 Mei', date: '2024-05-25', type: 'tagihan', icon: Clock, iconColor: 'text-error' },
    { id: 2, text: 'Voucher #00123 menunggu approval', date: '2024-05-20', type: 'voucher', icon: FileText, iconColor: 'text-warning' },
    { id: 3, text: 'Pajak PPh 21 jatuh tempo 30 Mei', date: '2024-05-30', type: 'pajak', icon: Percent, iconColor: 'text-error' },
    { id: 4, text: 'Periksa laporan keuangan bulan April', date: '2024-05-18', type: 'umum', icon: ClipboardList, iconColor: 'text-primary' },
  ];


  return (
    <div className="grid gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryData.map((card, index) => (
          <SummaryCard key={index} {...card} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Financial Insights Card */}
        <div className="rounded-xl bg-surface p-6 shadow-card animate-fade-in">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20">
              <BarChart className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-text">Financial Insights</h3>
              <p className="text-sm text-text-secondary">Analisis mendalam tentang performa keuangan Anda.</p>
            </div>
          </div>
          <div className="relative h-64">
            <img
              src="https://images.pexels.com/photos/3184433/pexels-photo-3184433.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt="Financial Insights"
              className="absolute inset-0 w-full h-full object-cover rounded-lg opacity-30"
            />
            <div className="relative z-10 flex flex-col justify-end h-full p-4 text-text">
              <p className="text-lg font-bold">Optimalkan Pengeluaran</p>
              <p className="text-sm text-text-secondary">
                Temukan area di mana Anda dapat mengurangi biaya dan meningkatkan efisiensi.
              </p>
              <button className="mt-4 self-start bg-primary text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors shadow-md">
                Pelajari Lebih Lanjut
              </button>
            </div>
          </div>
        </div>

        {/* Market Trends Card */}
        <div className="rounded-xl bg-surface p-6 shadow-card animate-fade-in">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/20">
              <LineChart className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-text">Market Trends</h3>
              <p className="text-sm text-text-secondary">Ikuti pergerakan pasar dan peluang investasi.</p>
            </div>
          </div>
          <div className="relative h-64">
            <img
              src="https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt="Market Trends"
              className="absolute inset-0 w-full h-full object-cover rounded-lg opacity-30"
            />
            <div className="relative z-10 flex flex-col justify-end h-full p-4 text-text">
              <p className="text-lg font-bold">Analisis Pasar Real-time</p>
              <p className="text-sm text-text-secondary">
                Dapatkan wawasan tentang tren pasar terbaru untuk keputusan yang lebih baik.
              </p>
              <button className="mt-4 self-start bg-accent text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors shadow-md">
                Lihat Detail
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Asset Purchase Overview Chart */}
        <div className="rounded-xl bg-surface p-6 shadow-card animate-fade-in">
          <h3 className="text-xl font-semibold text-text mb-2">Ringkasan Pembelian Aset</h3>
          <p className="text-sm text-text-secondary mb-4">Total pembelian per bulan (dalam Juta Rupiah)</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsBarChart data={assetPurchaseData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E9ECEF" />
                <XAxis dataKey="name" stroke="#6C757D" />
                <YAxis stroke="#6C757D" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E9ECEF', borderRadius: '0.5rem' }}
                  labelStyle={{ color: '#212529' }}
                  itemStyle={{ color: '#212529' }}
                />
                <Bar dataKey="value" fill="#4A90E2" radius={[10, 10, 0, 0]} />
              </RechartsBarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sales Overview Chart */}
        <div className="rounded-xl bg-surface p-6 shadow-card animate-fade-in">
          <h3 className="text-xl font-semibold text-text mb-2">Ikhtisar Penjualan</h3>
          <p className="text-sm text-text-secondary mb-4">4% lebih banyak di 2021</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsLineChart data={salesOverviewData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E9ECEF" />
                <XAxis dataKey="name" stroke="#6C757D" />
                <YAxis stroke="#6C757D" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E9ECEF', borderRadius: '0.5rem' }}
                  labelStyle={{ color: '#212529' }}
                  itemStyle={{ color: '#212529' }}
                />
                <Line type="monotone" dataKey="sales" stroke="#F472B6" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="profit" stroke="#4A90E2" strokeWidth={3} dot={false} />
              </RechartsLineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Total Payments Card */}
        <div className="rounded-xl bg-surface p-6 shadow-card animate-fade-in">
          <h3 className="text-xl font-semibold text-text mb-4">Total Pembayaran</h3>
          <div className="space-y-3">
            {paymentSummary.map((item, index) => (
              <div key={index} className="flex items-center justify-between border-b border-border pb-2 last:border-b-0 last:pb-0">
                <p className="text-text">{item.type}</p>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-text">{item.amount}</span>
                  <span className={cn("text-sm", item.color)}>{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PPN Status Card */}
        <div className="rounded-xl bg-surface p-6 shadow-card animate-fade-in">
          <h3 className="text-xl font-semibold text-text mb-4">Status PPN</h3>
          <div className="space-y-3">
            {ppnStatus.map((item, index) => (
              <div key={index} className="flex items-center justify-between border-b border-border pb-2 last:border-b-0 last:pb-0">
                <p className="text-text">{item.type}</p>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-text">{item.value}</span>
                  <span className={cn("text-sm", item.color)}>{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reminders Card */}
      <div className="rounded-xl bg-surface p-6 shadow-card animate-fade-in">
        <h3 className="text-xl font-semibold text-text mb-4">Reminder</h3>
        <div className="space-y-4">
          {reminders.map((reminder) => (
            <div key={reminder.id} className="flex items-center gap-4 p-3 rounded-lg bg-background border border-border">
              <div className={cn("flex h-10 w-10 items-center justify-center rounded-full", reminder.iconColor.replace('text-', 'bg-') + '/20')}>
                <reminder.icon className={cn("h-5 w-5", reminder.iconColor)} />
              </div>
              <div className="flex-1">
                <p className="font-medium text-text">{reminder.text}</p>
                <p className="text-sm text-text-secondary">{new Date(reminder.date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
              <button className="text-primary hover:text-primary/80 text-sm font-medium">Lihat</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
