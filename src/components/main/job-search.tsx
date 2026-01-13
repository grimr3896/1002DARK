'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { AdminPasscodeDialog } from './admin-passcode-dialog';

const ADMIN_TRIGGER_CODE = 'POINTBREAK101';

export function JobSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showPasscodeDialog, setShowPasscodeDialog] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (searchTerm === ADMIN_TRIGGER_CODE) {
      setShowPasscodeDialog(true);
    }
  }, [searchTerm]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim() && searchTerm !== ADMIN_TRIGGER_CODE) {
      router.push(`/roles?q=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  const handlePasscodeSuccess = () => {
    setShowPasscodeDialog(false);
    router.push('/admin/dashboard');
  };

  return (
    <>
      <AdminPasscodeDialog
        isOpen={showPasscodeDialog}
        onOpenChange={setShowPasscodeDialog}
        onSuccess={handlePasscodeSuccess}
      />
      <form onSubmit={handleSearch} className="flex w-full max-w-2xl mx-auto items-center space-x-2 my-8">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search for job titles like 'Nurse' or 'Developer'..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-12 text-base"
          />
        </div>
        <Button type="submit" size="lg">Search</Button>
      </form>
    </>
  );
}
