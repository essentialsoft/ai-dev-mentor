import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { LoginForm } from '@/components/LoginForm';
import { Navigation } from '@/components/Navigation';
import { Code } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleLoginSuccess = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="bg-primary/10 p-4 rounded-full">
                <Code className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-4">
              Sign in to GenAI Training
            </h1>
            <p className="text-muted-foreground max-w-md mx-auto">
              Access your personalized learning dashboard and continue your AI development journey
            </p>
          </div>

          {/* Login Form */}
          <LoginForm onSuccess={handleLoginSuccess} />

          {/* Features */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="bg-primary/10 p-3 rounded-lg w-fit mx-auto mb-3">
                <Code className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Track Progress</h3>
              <p className="text-sm text-muted-foreground">
                Monitor your learning journey across all 20 modules
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary/10 p-3 rounded-lg w-fit mx-auto mb-3">
                <Code className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Personalized Learning</h3>
              <p className="text-sm text-muted-foreground">
                Get recommendations based on your skill level and progress
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary/10 p-3 rounded-lg w-fit mx-auto mb-3">
                <Code className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Certificates</h3>
              <p className="text-sm text-muted-foreground">
                Earn completion certificates for your achievements
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;