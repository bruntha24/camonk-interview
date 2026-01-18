import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, User, LogOut } from 'lucide-react';
import { Container } from './Container';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AuthModal } from './AuthModal';

interface UserType {
  name: string;
  email: string;
}

const navLinks = [
  { name: 'Tools', href: '#tools' },
  { name: 'Practice', href: '#practice' },
  { name: 'Events', href: '#events' },
  { name: 'Job Board', href: '#jobs' },
  { name: 'Points', href: '#points' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState<UserType | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  /* Load user from localStorage */
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData: UserType) => {
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border">
      <Container>
        <nav className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary">
              <span className="text-primary-foreground font-bold text-lg">CA</span>
            </div>
            <span className="font-bold text-xl text-foreground">MONK</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-muted-foreground font-medium transition-colors hover:text-foreground
                after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px]
                after:bg-blue-500 after:transition-all hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Profile / Avatar */}
          <div className="hidden md:block relative">
            {!user ? (
              <Button
                className="rounded-full gap-2"
                onClick={() => setShowAuth(true)}
              >
                <User className="w-4 h-4" />
                Login
              </Button>
            ) : (
              <>
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="w-10 h-10 rounded-full bg-blue-500 text-white font-bold flex items-center justify-center"
                >
                  {user.name.charAt(0).toUpperCase()}
                </button>

                {menuOpen && (
                  <div className="absolute right-0 mt-2 bg-card border rounded-lg w-44 shadow-lg overflow-hidden">
                    <div className="px-4 py-2 text-sm text-muted-foreground">
                      {user.email}
                    </div>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 w-full px-4 py-2 text-sm hover:bg-muted"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </nav>
      </Container>

      {/* Auth Modal */}
      {showAuth && (
        <AuthModal
          onClose={() => setShowAuth(false)}
          onLogin={handleLogin}
        />
      )}
    </header>
  );
}
