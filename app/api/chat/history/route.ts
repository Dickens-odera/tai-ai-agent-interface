import { getUserChatHistory } from '@/actions/chat';
import { auth } from '@clerk/nextjs/server';

export async function GET() {
  const user = await auth();

  if (!user || !user.userId) {
    return Response.json('Unauthorized!', { status: 401 });
  }

  // biome-ignore lint: Forbidden non-null assertion.
  const chats = await getUserChatHistory(user.userId);
  return Response.json(chats);
}
