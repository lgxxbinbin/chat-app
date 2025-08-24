import type { ChatMessage } from '@/model';
import { generateMessageId } from './index';

export const createNewMessage = (text: string, userId: string): ChatMessage => {
  const now = new Date();
  return {
    messageId: generateMessageId(),
    text,
    datetime: now.toISOString(),
    time: now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    }),
    userId,
  };
};

export const formatMessageTime = (datetime: string): string => {
  return new Date(datetime).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
};
