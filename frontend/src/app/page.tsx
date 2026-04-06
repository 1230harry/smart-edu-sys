import { PortalCard } from '../components/portal-card';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl p-8 space-y-4">
      <h1 className="text-3xl font-bold">Smart Education Platform</h1>
      <p className="text-slate-600">Unified portal for Admin, Student, Teacher and Parent users.</p>
      <div className="grid gap-4 md:grid-cols-2">
        <PortalCard title="Admin Portal" description="Admissions CRM and ERP lab oversight" href="/admin" />
        <PortalCard title="Student Portal" description="Courses, labs and admissions updates" href="/student" />
        <PortalCard title="Teacher Portal" description="Class management and lab schedule" href="/teacher" />
        <PortalCard title="Parent Portal" description="Student progress and notifications" href="/parent" />
      </div>
    </main>
  );
}
