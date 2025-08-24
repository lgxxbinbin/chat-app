import type { FC } from 'react';
import { CircleCheck, CircleAlert } from 'lucide-react';

interface MessageStatusProps {
  status?: 'sent' | 'error';
}

const MessageStatus: FC<MessageStatusProps> = ({ status }) => {
  if (!status) return null;

  if (status === 'sent') {
    return (
      <>
        <CircleCheck color="#9ec94a" />
        <span className="text-gray-600 text-tiny">Sent</span>
      </>
    );
  }

  if (status === 'error') {
    return (
      <>
        <CircleAlert color="#b71e3c" />
        <span className="text-gray-600 text-tiny">Error</span>
      </>
    );
  }

  return null;
};

export default MessageStatus;
