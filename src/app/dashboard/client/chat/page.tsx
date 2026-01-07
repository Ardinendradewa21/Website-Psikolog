import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import ChatClient from './ChatClient';

export const dynamic = 'force-dynamic';

export default async function ChatPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const userName = session.user.name || 'Pengguna';

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar role="client" />
      <main className="flex-1 p-8 ml-64">
        <h1 className="text-2xl font-bold mb-6">Chat</h1>
        <ChatClient userName={userName} />
      </main>
    </div>
  );
}
