import { useState } from 'react';
import { X, User, Mail, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AuthModalProps {
  onClose: () => void;
  onLogin: (user: { name: string; email: string }) => void;
}

export function AuthModal({ onClose, onLogin }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = () => {
    if (!email || !password || (!isLogin && !name)) return;

    const user = { name: name || email.split('@')[0], email };

    // store user locally
    localStorage.setItem('user', JSON.stringify(user));

    onLogin(user);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
      <div className="bg-card w-full max-w-sm rounded-xl p-6 relative">
        <button className="absolute top-4 right-4" onClick={onClose}>
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-bold mb-4">
          {isLogin ? 'Login' : 'Create Account'}
        </h2>

        {/* Name (only for signup) */}
        {!isLogin && (
          <div className="mb-3 flex items-center gap-2 border rounded-md px-3">
            <User className="w-4 h-4 text-muted-foreground" />
            <input
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full py-2 outline-none bg-transparent"
            />
          </div>
        )}

        {/* Email */}
        <div className="mb-3 flex items-center gap-2 border rounded-md px-3">
          <Mail className="w-4 h-4 text-muted-foreground" />
          <input
            placeholder="Email address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full py-2 outline-none bg-transparent"
          />
        </div>

        {/* Password */}
        <div className="mb-4 flex items-center gap-2 border rounded-md px-3">
          <Lock className="w-4 h-4 text-muted-foreground" />
          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full py-2 outline-none bg-transparent"
          />
        </div>

        <Button className="w-full mb-3" onClick={handleSubmit}>
          {isLogin ? 'Login' : 'Create Account'}
        </Button>

        <p className="text-sm text-center text-muted-foreground">
          {isLogin ? "Don't have an account?" : 'Already have an account?'}
          <button
            className="ml-1 text-blue-500 font-medium"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? 'Create one' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
}
