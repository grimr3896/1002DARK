import { notFound } from "next/navigation";
import { getRoleById, getDepartmentById } from "@/lib/data";
import { PublicLayout } from "@/components/layout/public-layout";
import { ApplicationForm } from "@/components/main/application-form";
import { JobDetails } from "@/components/main/job-details";

type ApplyPageProps = {
  params: {
    roleId: string;
  };
};

export default async function ApplyPage({ params }: ApplyPageProps) {
  const role = getRoleById(params.roleId);
  if (!role) {
    notFound();
  }

  const department = getDepartmentById(role.departmentId);
  if (!department) {
    notFound();
  }
  
  return (
    <PublicLayout>
      <div className="relative">
        <ApplicationForm 
          role={role} 
          departmentName={department.name} 
        />
        <JobDetails role={role} />
      </div>
    </PublicLayout>
  );
}
