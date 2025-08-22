export interface Message {
  messageId: string;
  text: string;
  datetime: string;
  userId: string;
}
export interface ChatMessage extends Message {
  status?: 'sent' | 'error';
  time: string;
  isError?: boolean;
}

export const mappingToChannelId = {
  'General Channel': '1',
  'Technology Channel': '2',
  'LGTM Channel': '3',
} as const;
export type ChannelName = keyof typeof mappingToChannelId;

export const channels = ['General Channel', 'Technology Channel', 'LGTM Channel'] as const;

export type User = {
  userId: string;
  avatarImg: string;
};
