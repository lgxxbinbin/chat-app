import { type ChannelName, type User } from '@/model';
import type { FC } from 'react';
import { users } from '@/mocks/chatMock';
import { channels, KEY_LOCAL_STORAGE } from '@/constants';

interface ChatSidebarProps {
  selectedUser: User;
  setSelectedUser: (user: User) => void;
  selectedChannel: ChannelName;
  setSelectedChannel: (channel: ChannelName) => void;
  setInput: React.Dispatch<React.SetStateAction<string>>;
  setShowLoadNewBtn: React.Dispatch<React.SetStateAction<boolean>>;
  setShowLoadOldBtn: React.Dispatch<React.SetStateAction<boolean>>;
}

const ChatSidebar: FC<ChatSidebarProps> = ({
  selectedUser,
  setSelectedUser,
  selectedChannel,
  setSelectedChannel,
  setInput,
  setShowLoadNewBtn,
  setShowLoadOldBtn,
}) => {
  const handleChangeUser = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedUser = users.find((user) => user.userId === e.target.value);
    if (selectedUser) {
      setSelectedUser(selectedUser);
    }
    reset();
  };

  const handleChangeChannel = (channel: ChannelName) => {
    setSelectedChannel(channel);
    reset();
  };

  const reset = () => {
    localStorage.removeItem(KEY_LOCAL_STORAGE.CHAT_INPUT);
    setInput('');
    setShowLoadOldBtn(true);
    setShowLoadNewBtn(true);
  };

  return (
    <div className="w-1/4 border-r border-gray-300 p-6 flex flex-col">
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">1. Choose your user</label>
        <select
          className="w-full border rounded px-3 py-2"
          value={selectedUser.userId}
          onChange={handleChangeUser}
        >
          {users.map((user) => (
            <option key={user.userId} value={user.userId}>
              {user.userId}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">2. Choose your Channel</label>
        <div className="flex flex-col gap-2">
          {channels.map((channel) => (
            <button
              key={channel}
              className={`cursor-pointer text-left px-3 py-2 rounded ${
                selectedChannel === channel ? 'bg-blue-100 font-semibold' : 'hover:bg-gray-100'
              }`}
              onClick={() => handleChangeChannel(channel)}
            >
              {channel}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChatSidebar;
