import LoadingSpinner from '@/components/LoadingSpinner';
import { Suspense, type FC, type ReactNode } from 'react';

interface SuspenseWrapperProps {
	fallback?: ReactNode;
	children: ReactNode;
}

const SuspenseWrapper: FC<SuspenseWrapperProps> = ({
	fallback = <LoadingSpinner />,
	children,
}) => {
	return <Suspense fallback={fallback}>{children}</Suspense>;
};

export default SuspenseWrapper;
