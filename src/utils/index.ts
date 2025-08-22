import type { ChatMessage } from '@/model';

export const generateMessageId = () => `temp-${Date.now()}-${Math.random().toString(36).slice(2)}`;

export const sortMessagesByDatetime = (messages: ChatMessage[]) => {
  return messages.sort(
    (a: ChatMessage, b: ChatMessage) =>
      new Date(a.datetime).getTime() - new Date(b.datetime).getTime()
  );
};
