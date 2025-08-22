export type ChatMessage = {
	id: number;
	user: string;
	text: string;
	time: string;
	status?: 'sent' | 'error';
};
