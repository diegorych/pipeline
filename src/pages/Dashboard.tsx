import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, ExternalLink, Settings, Users, Globe } from 'lucide-react';
import { toast } from 'sonner';

interface Website {
  id: string;
  name: string;
  domain: string | null;
  github_repo_url: string;
  github_repo_name: string;
  status: string;
  created_at: string;
}

interface UserRole {
  id: string;
  role: string;
  website: Website;
}

export default function Dashboard() {
  const { user, loading, signOut } = useAuth();
  const [websites, setWebsites] = useState<UserRole[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchUserWebsites();
    }
  }, [user]);

  const fetchUserWebsites = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('user_roles')
        .select(`
          id,
          role,
          websites (
            id,
            name,
            domain,
            github_repo_url,
            github_repo_name,
            status,
            created_at
          )
        `)
        .eq('user_id', user.id);

      if (error) throw error;

      setWebsites(data?.map(item => ({
        id: item.id,
        role: item.role,
        website: item.websites as Website
      })) || []);
    } catch (error) {
      console.error('Error fetching websites:', error);
      toast.error('Failed to load websites');
    } finally {
      setIsLoading(false);
    }
  };

  if (loading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case 'admin': return 'default';
      case 'editor': return 'secondary';
      case 'viewer': return 'outline';
      default: return 'outline';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Pipeline.app</h1>
            <p className="text-muted-foreground">Content Management Dashboard</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              Welcome, {user.email}
            </span>
            <Button variant="outline" onClick={signOut}>
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Websites</CardTitle>
              <Globe className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{websites.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Admin Access</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {websites.filter(w => w.role === 'admin').length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Editor Access</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {websites.filter(w => w.role === 'editor').length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Websites Grid */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Your Websites</h2>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Website
          </Button>
        </div>

        {websites.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Globe className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No websites yet</h3>
              <p className="text-muted-foreground text-center mb-4">
                You don't have access to any websites yet. Contact your administrator to get started.
              </p>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Request Access
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {websites.map((userRole) => (
              <Card key={userRole.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{userRole.website.name}</CardTitle>
                    <Badge variant={getRoleBadgeVariant(userRole.role)}>
                      {userRole.role}
                    </Badge>
                  </div>
                  <CardDescription>
                    {userRole.website.domain || userRole.website.github_repo_name}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Status:</span>
                      <Badge variant={userRole.website.status === 'active' ? 'default' : 'secondary'}>
                        {userRole.website.status}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Repository:</span>
                      <a 
                        href={userRole.website.github_repo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline flex items-center gap-1"
                      >
                        {userRole.website.github_repo_name}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Button 
                        size="sm" 
                        className="flex-1"
                        onClick={() => {
                          // This will later navigate to the CMS interface
                          toast.info('CMS interface coming soon!');
                        }}
                      >
                        Edit Content
                      </Button>
                      {(userRole.role === 'admin') && (
                        <Button variant="outline" size="sm">
                          <Settings className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}