import type { FC } from 'react';
import StyledButton from '@/components/StyledButton';
import { LoaderCircle, Send } from 'lucide-react';

interface MessageInputProps {
  input: string;
  setInput: (input: string) => void;
  handleSend: () => Promise<void>;
  isSending: boolean;
}

const MessageInput: FC<MessageInputProps> = ({ input, setInput, handleSend, isSending }) => {
  return (
    <div className="px-6 py-4 bg-background flex flex-col gap-2 shrink-0">
      <textarea
        className="flex-1 border border-gray-400 rounded px-3 py-2 focus:outline-none 
                  focus:ring-2 focus:ring-secondary-500 bg-white"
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
      <StyledButton onClick={handleSend} disabled={isSending}>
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
  );
};

export default MessageInput;
