import StyledButton from '@/components/StyledButton';
import type { ChatMessage } from '@/model';
import { ArrowDown, CircleAlert, CircleCheck, Send } from 'lucide-react';
import type { FC } from 'react';

interface ChatAreaProps {
  selectedUser: string;
  selectedChannel: string;
  handleSend: () => void;
  input: string;
  setInput: (input: string) => void;
  messages: ChatMessage[];
}

const ChatArea: FC<ChatAreaProps> = ({
  selectedUser,
  selectedChannel,
  handleSend,
  messages,
  input,
  setInput,
}) => {
  return (
    <div className="flex-1 flex flex-col">
      {/* Channel Header */}
      <div className="border-b border-gray-300 px-6 py-4 flex items-center justify-between">
        <div className="text-lg font-semibold">{selectedChannel}</div>
        <button className="bg-cyan-600 text-white px-4 py-1 rounded hover:bg-cyan-700 text-sm">
          Read More <span className="inline-block rotate-180">⬆️</span>
        </button>
      </div>
      {/* Messages */}
      <ul className="chat-container flex-1 overflow-y-auto px-6 py-4 space-y-4 bg-background">
        {messages.map((msg) => (
          <li
            key={msg.id}
            className={`flex gap-1 mb-8 items-center ${
              msg.user === selectedUser ? 'justify-end' : 'justify-start'
            }`}
          >
            <div
              className={`chat-avatar flex flex-col items-center ${
                msg.user === selectedUser ? 'order-3' : 'order-1'
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-lg font-bold text-cyan-700 border-2 border-white">
                {msg.user.charAt(0)}
              </div>
              <p className="text-gray-600 text-tiny">{msg.user}</p>
            </div>

            <div
              className={`relative chat-text rounded-lg px-4 py-2 shadow bg-white order-2 ${
                msg.user === selectedUser ? 'text-right mr-2' : 'ml-2'
              }`}
            >
              {/* Caret */}
              {msg.user === selectedUser ? (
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

              <div className="whitespace-pre-line text-gray-800 text-sm">{msg.text}</div>
            </div>

            <div
              className={`chat-time flex gap-1 items-center text-xs mt-1 ${
                msg.user === selectedUser ? 'order-1 text-right' : 'order-3 text-left'
              }`}
            >
              {msg.time}
              {msg.user === selectedUser && msg.status === 'sent' && (
                <>
                  <CircleCheck color="#9ec94a" />
                  <span className=" text-gray-600 text-tiny ">Sent</span>
                </>
              )}
              {msg.user === selectedUser && msg.status === 'error' && (
                <>
                  <CircleAlert />
                  <span className="text-gray-600 text-tiny ">Error</span>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>

      {/* Input */}
      <div className="px-6 py-4 bg-background flex flex-col gap-2 ">
        <StyledButton>
          Read more <ArrowDown />
        </StyledButton>
        <textarea
          className="flex-1 border border-gray-400 rounded px-3 py-2 focus:outline-none 
                    focus:ring-2 focus:ring-cyan-500 bg-white"
          placeholder="Type your message here..."
          rows={5}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />

        <StyledButton onClick={handleSend}>
          Read more <Send />
        </StyledButton>
      </div>
    </div>
  );
};

export default ChatArea;
