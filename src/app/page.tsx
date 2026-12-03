import { redirect } from 'next/navigation';
import DashboardClient from './DashboardClient';

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const params = await searchParams;
  if (!params?.tab) {
    redirect('/welcome');
  }
  return <DashboardClient />;
}
