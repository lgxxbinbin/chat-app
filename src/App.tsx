import { useState } from 'react';

const users = ['Russell', 'Sam', 'Joyse'];
const channels = ['General Channel', 'Technology Channel', 'LGTM Channel'];

type Message = {
	id: number;
	user: string;
	text: string;
	time: string;
	status?: 'sent' | 'error';
};

const initialMessages: Message[] = [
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

function App() {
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
		<div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
			<div className="w-full max-w-5xl bg-white rounded-lg shadow-lg flex h-[700px]">
				{/* Sidebar */}
				<div className="w-1/4 border-r p-6 flex flex-col">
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

				{/* Chat Area */}
				<div className="flex-1 flex flex-col">
					{/* Channel Header */}
					<div className="border-b px-6 py-4 flex items-center justify-between">
						<div className="text-lg font-semibold">{selectedChannel}</div>
						<button className="bg-cyan-600 text-white px-4 py-1 rounded hover:bg-cyan-700 text-sm">
							Read More <span className="inline-block rotate-180">⬆️</span>
						</button>
					</div>
					{/* Messages */}
					<div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 bg-gray-50">
						{messages.map((msg) => (
							<div
								key={msg.id}
								className={`flex ${
									msg.user === selectedUser ? 'justify-end' : 'justify-start'
								}`}
							>
								<div className="flex items-end gap-2 max-w-[70%]">
									{msg.user !== selectedUser && (
										<div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-lg font-bold text-cyan-700 border-2 border-white">
											{msg.user.charAt(0)}
										</div>
									)}
									<div>
										<div
											className={`rounded-lg px-4 py-2 shadow ${
												msg.user === selectedUser
													? 'bg-cyan-100 text-right'
													: 'bg-white'
											}`}
										>
											<div className="font-semibold text-cyan-700 text-sm mb-1 flex items-center gap-1">
												{msg.user}
												{msg.status === 'sent' && (
													<span className="text-green-500 text-xs ml-1">
														✔️Sent
													</span>
												)}
												{msg.status === 'error' && (
													<span className="text-red-500 text-xs ml-1">
														❌Error
													</span>
												)}
											</div>
											<div className="whitespace-pre-line text-gray-800 text-sm">
												{msg.text}
											</div>
										</div>
										<div className="text-xs text-gray-400 mt-1 text-right">
											{msg.time}
										</div>
									</div>
								</div>
							</div>
						))}
					</div>
					{/* Input */}
					<div className="border-t px-6 py-4 bg-white flex gap-2 items-center">
						<input
							className="flex-1 border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
							type="text"
							placeholder="Send Message"
							value={input}
							onChange={(e) => setInput(e.target.value)}
							onKeyDown={(e) => e.key === 'Enter' && handleSend()}
						/>
						<button
							className="bg-cyan-600 text-white px-4 py-2 rounded hover:bg-cyan-700"
							onClick={handleSend}
						>
							Send Message <span className="ml-1">✈️</span>
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}

export default App;
