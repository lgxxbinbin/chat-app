import type { FC } from 'react';
import type { ChatMessage, User } from '@/model';
import { useRef, useEffect } from 'react';
import MessageList from '../MessageList';
import MessageInput from '../MessageInput';

interface ChatAreaProps {
  selectedUser: User;
  selectedChannel: string;
  input: string;
  setInput: (input: string) => void;
  messages: ChatMessage[];
  handleSend: () => Promise<void>;
  handleFetchMore?: (messageId: string, old: boolean) => void;
  hasOlderMessages: boolean;
  hasNewerMessages: boolean;
  isSending: boolean;
  isLoadingMessages: boolean;
}

const ChatArea: FC<ChatAreaProps> = ({
  selectedUser,
  selectedChannel,
  input,
  setInput,
  messages,
  handleSend,
  handleFetchMore,
  hasOlderMessages,
  hasNewerMessages,
  isSending,
  isLoadingMessages,
}) => {
  const messagesContainerRef = useRef<HTMLUListElement>(null);
  const prevMessagesLengthRef = useRef(messages.length);
  const isLoadingOlder = useRef(false);

  // Handle scroll behavior for messages changes
  useEffect(() => {
    if (messages.length > prevMessagesLengthRef.current) {
      const container = messagesContainerRef.current;
      if (container && isLoadingOlder.current) {
        // When loading older messages, maintain relative scroll position
        const oldScrollHeight = container.scrollHeight;
        const oldScrollTop = container.scrollTop;
        requestAnimationFrame(() => {
          const newScrollHeight = container.scrollHeight;
          const scrollDiff = newScrollHeight - oldScrollHeight;
          container.scrollTop = oldScrollTop + scrollDiff;
        });
      } else {
        const lastMessage = messages[messages.length - 1];
        const isSelfMessage = lastMessage?.userId === selectedUser.userId;
        const wasNearBottom = isUserNearBottom();

        if (isSelfMessage) {
          requestAnimationFrame(() => {
            if (!wasNearBottom) {
              // If not at bottom, force scroll to bottom
              container?.scrollTo({
                top: container.scrollHeight,
                behavior: 'smooth',
              });
            } else {
              // If at bottom, just update scroll position instantly
              container?.scrollTo({
                top: container.scrollHeight,
                behavior: 'instant',
              });
            }
          });
        }
      }
    }
    prevMessagesLengthRef.current = messages.length;
    isLoadingOlder.current = false;
  }, [messages, selectedUser.userId]);

  // Scroll to bottom on channel/user change
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [selectedChannel, selectedUser]);

  const isUserNearBottom = () => {
    const container = messagesContainerRef.current;
    if (container) {
      return container.scrollHeight - container.scrollTop <= container.clientHeight + 150;
    }
    return false;
  };

  const onFetchMore = (old: boolean) => {
    if (messages.length > 0 && handleFetchMore) {
      isLoadingOlder.current = old;
      let messageId;

      if (old) {
        for (let i = 0; i < messages.length; i++) {
          if (!messages[i].status) {
            messageId = messages[i].messageId.toString();
            break;
          }
        }
      } else {
        for (let i = messages.length - 1; i >= 0; i--) {
          if (messages[i].status === 'sent' || !messages[i].status) {
            messageId = messages[i].messageId.toString();
            break;
          }
        }
      }

      if (messageId) {
        handleFetchMore(messageId, old);
      }
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="border-b border-gray-300 px-6 py-4 shrink-0">
        <div className="text-lg font-semibold">{selectedChannel}</div>
      </div>

      <MessageList
        messages={messages}
        selectedUser={selectedUser}
        hasOlderMessages={hasOlderMessages}
        hasNewerMessages={hasNewerMessages}
        isLoadingMessages={isLoadingMessages}
        onFetchMore={onFetchMore}
        containerRef={messagesContainerRef}
      />

      <MessageInput
        input={input}
        setInput={setInput}
        handleSend={handleSend}
        isSending={isSending}
      />
    </div>
  );
};

export default ChatArea;
