import { ArrowRight, ShieldCheck } from 'lucide-react';
import AnimatedPage from '../components/ui/AnimatedPage';
import { useState } from 'react'; // Import useState

const LoginPage = ({ setIsAuthenticated }) => { // Receive setIsAuthenticated prop
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(''); // Clear previous errors

    if (username === 'exp' && password === '123') {
      setIsAuthenticated(true); // Authenticate user
    } else {
      setError('Username atau kata sandi salah.'); // Set error message
    }
  };

  return (
    <AnimatedPage>
      <div className="min-h-screen w-full flex bg-background">
        <div className="w-1/2 hidden lg:block relative bg-primary">
          <div className="relative z-10 flex flex-col justify-end h-full p-16 text-white">
            <h1 className="text-5xl font-bold leading-tight mb-4">
              Transformasi Keuangan Digital Anda.
            </h1>
            <p className="text-xl text-white/80">
              Akses dasbor canggih untuk mengelola aset, pembayaran, dan pajak dengan efisiensi tak tertandingi.
            </p>
          </div>
        </div>
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
          <div className="max-w-md w-full space-y-8 animate-fade-in">
            <div>
              <div className="flex items-center justify-center gap-3 mb-6">
                <ShieldCheck className="h-10 w-10 text-primary" />
                <h2 className="text-4xl font-bold text-center text-text">
                  Finance<span className="text-primary">Dash</span>
                </h2>
              </div>
              <p className="mt-2 text-center text-lg text-text-secondary">
                Selamat datang kembali! Silakan masuk.
              </p>
            </div>
            <form className="mt-8 space-y-6" onSubmit={handleSubmit}> {/* Add onSubmit */}
              <div className="rounded-md shadow-sm -space-y-px">
                <div>
                  <label htmlFor="username-input" className="sr-only">
                    Username
                  </label>
                  <input
                    id="username-input"
                    name="username"
                    type="text" // Changed to text for 'exp' username
                    autoComplete="username"
                    required
                    className="appearance-none rounded-t-md relative block w-full px-4 py-3 bg-surface border border-border placeholder-text-secondary text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary z-10 sm:text-sm"
                    placeholder="Username" // Changed placeholder
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="password" className="sr-only">
                    Kata Sandi
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    className="appearance-none rounded-b-md relative block w-full px-4 py-3 bg-surface border border-border placeholder-text-secondary text-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary z-10 sm:text-sm"
                    placeholder="Kata Sandi"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              {error && ( // Display error message if present
                <p className="mt-2 text-sm text-error text-center">{error}</p>
              )}

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-primary bg-surface border-border rounded focus:ring-primary"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-text-secondary">
                    Ingat saya
                  </label>
                </div>

                <div className="text-sm">
                  <a href="#" className="font-medium text-primary hover:text-primary/80 transition-colors">
                    Lupa kata sandi?
                  </a>
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-md text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary focus:ring-offset-background transition-all duration-300 ease-in-out"
                >
                  <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                    <ArrowRight className="h-5 w-5 text-blue-200 group-hover:translate-x-1 transition-transform" />
                  </span>
                  Masuk
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </AnimatedPage>
  );
};

export default LoginPage;
