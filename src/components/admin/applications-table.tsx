
'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { getDepartments } from '@/lib/data';
import type { Application } from '@/lib/types';
import { format } from 'date-fns';
import { useCollection } from 'react-firebase-hooks/firestore';
import { collection, query, orderBy } from 'firebase/firestore';
import { db } from '@/firebase/client';
import { Skeleton } from '../ui/skeleton';
import { mockApplications } from '@/lib/mock-data';

type Status = "Pending" | "Approved" | "Rejected";

export function ApplicationsTable() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<Record<Status, boolean>>({
    Pending: true,
    Approved: true,
    Rejected: true,
  });
  const [departmentFilter, setDepartmentFilter] = useState<Record<string, boolean>>({});
  
  const router = useRouter();
  const departments = getDepartments();

  const [applicationsSnapshot, loading, error] = useCollection(
    query(collection(db, 'applications'), orderBy('submittedAt', 'desc'))
  );

  const allApplications: Application[] = useMemo(() => {
    if (applicationsSnapshot && applicationsSnapshot.docs.length > 0) {
      return applicationsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        submittedAt: doc.data().submittedAt?.toDate() // Convert Firestore Timestamp to Date
      } as Application));
    }
    // Use mock data if firestore is empty or loading
    return mockApplications.map(app => ({...app, submittedAt: new Date(app.submittedAt)}));
  }, [applicationsSnapshot]);

  useEffect(() => {
    // Initialize department filter with all departments selected
    const initialDeptFilter: Record<string, boolean> = {};
    departments.forEach(dept => {
      initialDeptFilter[dept.id] = true;
    });
    setDepartmentFilter(initialDeptFilter);
  }, [departments]);

  const filteredApplications = useMemo(() => {
    const activeStatuses = Object.entries(statusFilter)
      .filter(([, checked]) => checked)
      .map(([status]) => status);
      
    const activeDepartments = Object.entries(departmentFilter)
      .filter(([, checked]) => checked)
      .map(([deptId]) => deptId);

    return allApplications.filter(app => {
      const searchMatch = app.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          app.roleName.toLowerCase().includes(searchTerm.toLowerCase());
      const statusMatch = activeStatuses.includes(app.status);
      // Ensure departmentId exists on the app object before trying to match
      const departmentMatch = app.departmentId ? activeDepartments.includes(app.departmentId) : true;

      return searchMatch && statusMatch && departmentMatch;
    });
  }, [allApplications, searchTerm, statusFilter, departmentFilter]);


  const handleStatusChange = (status: Status, checked: boolean) => {
    setStatusFilter(prev => ({ ...prev, [status]: checked }));
  };
  
  const handleDepartmentChange = (deptId: string, checked: boolean) => {
    setDepartmentFilter(prev => ({ ...prev, [deptId]: checked }));
  };
  
  if (error) {
    return <p className="text-destructive">Error: {error.message}</p>;
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
        <Input
          placeholder="Filter by name or role..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full sm:max-w-sm"
        />
        <div className="flex gap-2">
            <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline">Status</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuLabel>Status</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {(Object.keys(statusFilter) as Status[]).map(status => (
                <DropdownMenuCheckboxItem
                    key={status}
                    checked={statusFilter[status]}
                    onCheckedChange={(checked) => handleStatusChange(status, Boolean(checked))}
                >
                    {status}
                </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline">Department</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuLabel>Department</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {departments.map(dept => (
                <DropdownMenuCheckboxItem
                    key={dept.id}
                    checked={departmentFilter[dept.id] || false}
                    onCheckedChange={(checked) => handleDepartmentChange(dept.id, Boolean(checked))}
                >
                    {dept.name}
                </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Applicant</TableHead>
              <TableHead className="hidden md:table-cell">Role</TableHead>
              <TableHead className="hidden lg:table-cell">Department</TableHead>
              <TableHead className="hidden sm:table-cell">Submitted</TableHead>
              <TableHead>Status</TableHead>
              <TableHead><span className="sr-only">Actions</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
                <TableRow>
                    <TableCell colSpan={6}>
                        <div className="space-y-2">
                            {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
                        </div>
                    </TableCell>
                </TableRow>
            ) : filteredApplications.length > 0 ? (
              filteredApplications.map((app) => (
                <TableRow key={app.id} className="cursor-pointer" onClick={() => router.push(`/admin/dashboard/application/${app.id}`)}>
                  <TableCell className="font-medium">
                    <div>{app.fullName}</div>
                    <div className="text-muted-foreground text-sm md:hidden">{app.roleName}</div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{app.roleName}</TableCell>
                  <TableCell className="hidden lg:table-cell">{app.departmentName}</TableCell>
                  <TableCell className="hidden sm:table-cell">{app.submittedAt ? format(app.submittedAt, 'PP') : 'N/A'}</TableCell>
                  <TableCell>
                    <Badge variant={app.status === 'Approved' ? 'default' : app.status === 'Rejected' ? 'destructive' : 'secondary'}>
                      {app.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" asChild>
                      <Link href={`/admin/dashboard/application/${app.id}`}>View</Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  No applications found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
