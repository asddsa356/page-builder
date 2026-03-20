import type { ReactNode } from 'react';
import type { DeviceView } from '../../types/builder';

interface Props {
  device: DeviceView;
  children: ReactNode;
}

const maxWidths: Record<DeviceView, string> = {
  desktop: 'max-w-full',
  tablet: 'max-w-[768px]',
  mobile: 'max-w-[375px]',
};

export function DeviceFrame({ device, children }: Props) {
  return (
    <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden bg-gray-100 dark:bg-gray-900">
      <div className="flex justify-center p-4">
        <div
          className={`w-full ${maxWidths[device]} ${
            device !== 'desktop'
              ? 'border border-gray-300 dark:border-gray-600 rounded-2xl shadow-2xl'
              : ''
          } bg-white dark:bg-gray-800 transition-all duration-300`}
        >
          <div className="overflow-hidden rounded-[inherit]">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
