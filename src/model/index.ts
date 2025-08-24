import type { mappingToChannelId } from '@/constants';

export type Message = {
  messageId: string;
  text: string;
  datetime: string;
  userId: string;
};

export type ChatMessage = Message & {
  status?: 'sent' | 'error';
  time: string;
  isError?: boolean;
};

export type ChannelName = keyof typeof mappingToChannelId;

export type User = {
  userId: string;
  avatarImg: string;
};

export type MessageStatusType = 'sent' | 'error';
export const MESSAGE_STATUS_SENT: MessageStatusType = 'sent';
export const MESSAGE_STATUS_ERROR: MessageStatusType = 'error';
