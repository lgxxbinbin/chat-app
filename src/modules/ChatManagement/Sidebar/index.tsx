import type { FC } from 'react';

const users = ['Russell', 'Sam', 'Joyse'];
const channels = ['General Channel', 'Technology Channel', 'LGTM Channel'];

interface ChatSidebarProps {
	selectedUser: string;
	setSelectedUser: (user: string) => void;
	selectedChannel: string;
	setSelectedChannel: (channel: string) => void;
}

const ChatSidebar: FC<ChatSidebarProps> = ({
	selectedUser,
	setSelectedUser,
	selectedChannel,
	setSelectedChannel,
}) => {
	return (
		<div className="w-1/4 border-r border-gray-300 p-6 flex flex-col">
			<div className="mb-6">
				<label className="block text-sm font-medium mb-2">
					1. Choose your user
				</label>
				<select
					className="w-full border rounded px-3 py-2"
					value={selectedUser}
					onChange={(e) => setSelectedUser(e.target.value)}
				>
					{users.map((user) => (
						<option key={user} value={user}>
							{user}
						</option>
					))}
				</select>
			</div>
			<div>
				<label className="block text-sm font-medium mb-2">
					2. Choose your Channel
				</label>
				<div className="flex flex-col gap-2">
					{channels.map((channel) => (
						<button
							key={channel}
							className={`text-left px-3 py-2 rounded ${
								selectedChannel === channel
									? 'bg-blue-100 font-semibold'
									: 'hover:bg-gray-100'
							}`}
							onClick={() => setSelectedChannel(channel)}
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
