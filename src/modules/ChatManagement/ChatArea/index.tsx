import StyledButton from '@/components/StyledButton';
import { ArrowDown, CircleAlert, CircleCheck, LoaderCircle, Send } from 'lucide-react';
import { useRef, useEffect } from 'react';
import type { FC } from 'react';
import { users } from '@/mocks/chatMock';
import type { ChatMessage, User } from '@/model';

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
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLUListElement>(null);
  const prevMessagesLengthRef = useRef(messages.length);
  const isLoadingOlder = useRef(false);

  const isUserNearBottom = () => {
    const container = messagesContainerRef.current;
    if (container) {
      return container.scrollHeight - container.scrollTop <= container.clientHeight + 150;
    }
    return false;
  };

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
      // Use smooth scrolling for channel changes
      container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [selectedChannel, selectedUser]);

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

  const { userId: selectedUserId } = selectedUser;

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="border-b border-gray-300 px-6 py-4 shrink-0">
        <div className="text-lg font-semibold">{selectedChannel}</div>
      </div>

      {messages.length > 0 && hasOlderMessages && (
        <div className="px-6 pt-4 pb-2">
          <StyledButton onClick={() => onFetchMore(true)}>
            Load older <ArrowDown className="transform rotate-180" />
          </StyledButton>
        </div>
      )}

      <ul
        ref={messagesContainerRef}
        className="chat-container flex-1 overflow-y-auto px-6 py-4 space-y-4 bg-background"
      >
        {isLoadingMessages ? (
          <div className="flex items-center justify-center h-full">
            <LoaderCircle className="w-8 h-8 animate-spin text-gray-500" />
          </div>
        ) : (
          messages.map((msg) => {
            const { messageId, text, time, userId, status } = msg;
            const isCurrentUser = userId === selectedUserId;
            const avatarImg = users.find((user) => user.userId === userId)?.avatarImg;

            return (
              <li
                key={`message-${messageId}`}
                className={`flex gap-1 mb-8 items-center ${
                  isCurrentUser ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`chat-avatar flex flex-col items-center ${
                    isCurrentUser ? 'order-3' : 'order-1'
                  }`}
                >
                  <img
                    src={avatarImg}
                    alt={userId}
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                  <p className="text-gray-600 text-tiny">{userId}</p>
                </div>

                <div
                  className={`relative chat-text rounded-lg px-4 py-2 shadow bg-white order-2 ${
                    isCurrentUser ? 'text-right mr-2' : 'ml-2'
                  }`}
                >
                  {/* Caret */}
                  {isCurrentUser ? (
                    <div
                      className="absolute top-2 -right-2 w-0 h-0 
                    border-t-[10px] border-b-[10px] border-l-[10px]
                    border-t-transparent border-b-transparent border-l-white"
                    ></div>
                  ) : (
                    <div
                      className="absolute top-2 -left-2 w-0 h-0 
                    border-t-[10px] border-b-[10px] border-r-[10px]
                    border-t-transparent border-b-transparent border-r-white"
                    ></div>
                  )}
                  <div className="whitespace-pre-line text-gray-800 text-sm">{text}</div>
                </div>

                <div
                  className={`chat-time flex gap-1 items-center text-xs mt-1 ${
                    isCurrentUser ? 'order-1 text-right' : 'order-3 text-left'
                  }`}
                >
                  {time}
                  {isCurrentUser && status === 'sent' && (
                    <>
                      <CircleCheck color="#9ec94a" />
                      <span className="text-gray-600 text-tiny">Sent</span>
                    </>
                  )}
                  {isCurrentUser && status === 'error' && (
                    <>
                      <CircleAlert color="#b71e3c" />
                      <span className="text-gray-600 text-tiny">Error</span>
                    </>
                  )}
                </div>
              </li>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </ul>

      <div className="px-6 py-4 bg-background flex flex-col gap-2 shrink-0">
        {messages.length > 0 && hasNewerMessages && (
          <StyledButton onClick={() => onFetchMore(false)}>
            Load newer <ArrowDown />
          </StyledButton>
        )}
        <textarea
          className="flex-1 border border-gray-400 rounded px-3 py-2 focus:outline-none 
                    focus:ring-2 focus:ring-cyan-500 bg-white"
          placeholder="Type your message here..."
          rows={5}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={async (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              await handleSend();
            }
          }}
        />
        <StyledButton
          onClick={async () => {
            await handleSend();
          }}
          disabled={isSending}
        >
          {isSending ? (
            <>
              Sending <LoaderCircle className="animate-spin" />
            </>
          ) : (
            <>
              Send Message <Send />
            </>
          )}
        </StyledButton>
      </div>
    </div>
  );
};

export default ChatArea;
