import type { FC } from 'react';
import type { ChatMessage } from '@/model';
import { users } from '@/mocks/chatMock';
import MessageStatus from '../MessageStatus';

interface MessageItemProps {
  message: ChatMessage;
  isCurrentUser: boolean;
}

const MessageItem: FC<MessageItemProps> = ({ message, isCurrentUser }) => {
  const { text, time, userId, status } = message;
  const avatarImg = users.find((user) => user.userId === userId)?.avatarImg;

  return (
    <li
      className={`flex gap-1 mb-8 items-center ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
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
        {isCurrentUser && <MessageStatus status={status} />}
      </div>
    </li>
  );
};

export default MessageItem;
