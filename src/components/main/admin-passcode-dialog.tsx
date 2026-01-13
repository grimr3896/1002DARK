'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const ADMIN_PASSCODE = '1994';

interface AdminPasscodeDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSuccess: () => void;
}

export function AdminPasscodeDialog({
  isOpen,
  onOpenChange,
  onSuccess,
}: AdminPasscodeDialogProps) {
  const [passcode, setPasscode] = useState('');
  const { toast } = useToast();

  const handleVerify = () => {
    if (passcode === ADMIN_PASSCODE) {
      toast({ title: 'Access Granted', description: 'Redirecting to Admin Panel...' });
      onSuccess();
    } else {
      toast({
        title: 'Access Denied',
        description: 'The passcode entered is incorrect.',
        variant: 'destructive',
      });
      setPasscode('');
    }
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setPasscode('');
    }
    onOpenChange(open);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Admin Access</DialogTitle>
          <DialogDescription>
            Enter the passcode to access the admin panel.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="passcode" className="text-right">
              Passcode
            </Label>
            <Input
              id="passcode"
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              className="col-span-3"
              onKeyDown={(e) => e.key === 'Enter' && handleVerify()}
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleVerify}>
            Verify & Enter
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
