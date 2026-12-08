import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password1, setPassword1] = useState('');
  const [password2, setPassword2] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    try {
      await register(username, email, password1, password2);
      navigate('/login');
    } catch (err: any) {
      if (err.response && err.response.data) {
        setErrors(err.response.data);
      } else {
        setErrors({ general: 'Erreur de connexion au serveur' });
      }
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh]">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Inscription</CardTitle>
        </CardHeader>
        <CardContent>
          {errors.general && <p className="text-red-500 text-sm mb-2">{errors.general}</p>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium">Nom d'utilisateur</label>
              <Input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              {errors.username && <p className="text-red-500 text-sm">{errors.username}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium">Email</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium">Mot de passe</label>
              <Input
                type="password"
                value={password1}
                onChange={(e) => setPassword1(e.target.value)}
                required
              />
              {errors.password1 && <p className="text-red-500 text-sm">{errors.password1}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium">Confirmation</label>
              <Input
                type="password"
                value={password2}
                onChange={(e) => setPassword2(e.target.value)}
                required
              />
              {errors.password2 && <p className="text-red-500 text-sm">{errors.password2}</p>}
            </div>
            <Button type="submit" className="w-full">S'inscrire</Button>
          </form>
          <p className="text-center text-sm mt-4">
            Déjà un compte ? <a href="/login" className="text-blue-600 hover:underline">Se connecter</a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}