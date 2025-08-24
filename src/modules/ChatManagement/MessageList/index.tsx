import type { FC } from 'react';
import type { ChatMessage, User } from '@/model';
import { LoaderCircle } from 'lucide-react';
import StyledButton from '@/components/StyledButton';
import MessageItem from '../MessageItem';

interface MessageListProps {
  messages: ChatMessage[];
  selectedUser: User;
  hasOlderMessages: boolean;
  hasNewerMessages: boolean;
  isLoadingMessages: boolean;
  onFetchMore: (old: boolean) => void;
  containerRef: React.RefObject<HTMLUListElement | null>;
}

const MessageList: FC<MessageListProps> = ({
  messages,
  selectedUser,
  hasOlderMessages,
  hasNewerMessages,
  isLoadingMessages,
  onFetchMore,
  containerRef,
}) => {
  const { userId: selectedUserId } = selectedUser;

  if (isLoadingMessages) {
    return (
      <div className="flex items-center justify-center h-full">
        <LoaderCircle className="w-8 h-8 animate-spin text-gray-500" />
      </div>
    );
  }

  return (
    <>
      {messages.length > 0 && hasOlderMessages && (
        <div className="px-6 pt-4 pb-2">
          <StyledButton onClick={() => onFetchMore(true)}>Read more</StyledButton>
        </div>
      )}

      <ul
        ref={containerRef}
        className="chat-container flex-1 overflow-y-auto px-6 py-4 space-y-4 bg-background"
      >
        {messages.map((message) => (
          <MessageItem
            key={message.messageId}
            message={message}
            isCurrentUser={message.userId === selectedUserId}
          />
        ))}
      </ul>

      {messages.length > 0 && hasNewerMessages && (
        <div className="px-6 py-4 bg-background">
          <StyledButton onClick={() => onFetchMore(false)}>Read more</StyledButton>
        </div>
      )}
    </>
  );
};

export default MessageList;
