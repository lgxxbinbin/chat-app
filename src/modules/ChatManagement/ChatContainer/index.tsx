import { useState } from 'react';
import ChatSidebar from '../Sidebar';
import ChatArea from '../ChatArea';
import type { ChatMessage } from '@/model';

const users = ['Russell', 'Sam', 'Joyse'];
const channels = ['General Channel', 'Technology Channel', 'LGTM Channel'];

const initialMessages: ChatMessage[] = [
  {
    id: 1,
    user: 'Russell',
    text: "Hello, I'm Russell.\nHow can I help you today?",
    time: '08:55',
  },
  {
    id: 2,
    user: 'Joyse',
    text: 'Hi, Russell\nI need more information about Developer Plan.',
    time: '08:56',
    status: 'sent',
  },
  {
    id: 3,
    user: 'Sam',
    text: 'Are we meeting today?\nProject has been already finished and I have results to show you.',
    time: '08:57',
  },
  {
    id: 4,
    user: 'Joyse',
    text: 'Well I am not sure.\nI have results to show you.',
    time: '08:59',
    status: 'sent',
  },
  {
    id: 5,
    user: 'Joyse',
    text: 'Hey, can you receive my chat?',
    time: '09:02',
    status: 'error',
  },
];

const ChatContainer = ({}) => {
  const [selectedUser, setSelectedUser] = useState(users[0]);
  const [selectedChannel, setSelectedChannel] = useState(channels[2]);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([
      ...messages,
      {
        id: messages.length + 1,
        user: selectedUser,
        text: input,
        time: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        status: 'sent',
      },
    ]);
    setInput('');
  };

  return (
    <div className="min-h-screen max-w-5xl mx-auto flex flex-col ">
      <div className="flex flex-col mb-4">
        <h5 className="text-2xl font-bold mb-2">1 day chat App</h5>
        <p>All messages will be deleted at every 00:00 UTC</p>
      </div>
      <div
        className="w-full max-w-5xl bg-background  
            flex items-stretch max-h-screen overflow-hidden"
      >
        {/* Sidebar */}
        <ChatSidebar
          selectedUser={selectedUser}
          setSelectedUser={setSelectedUser}
          selectedChannel={selectedChannel}
          setSelectedChannel={setSelectedChannel}
        />

        {/* Chat Area */}
        <ChatArea
          messages={messages}
          input={input}
          handleSend={handleSend}
          setInput={setInput}
          selectedUser={selectedUser}
          selectedChannel={selectedChannel}
        />
      </div>
    </div>
  );
};
export default ChatContainer;
