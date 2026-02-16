import React from 'react';
import { ButtonGroup, Button } from '@ascent/ui-library';

const ButtonGroupPage: React.FC = () => {
  return (
    <div className="max-w-5xl">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">ButtonGroup</h1>
      <p className="text-xl text-gray-600 mb-12">
        Documentation for ButtonGroup component.
      </p>

      <div className="mb-14">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Basic Example</h2>
        
        <div className="border border-gray-200 rounded-lg p-10 bg-white mb-4">
          <ButtonGroup />
        </div>

        <div className="bg-gray-900 rounded-lg p-6 overflow-x-auto">
          <pre className="text-gray-100 text-sm font-mono"><code>{`<ButtonGroup, Button />`}</code></pre>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-14" />

      <div className="mb-14">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">API</h2>
        <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm">
          <table className="min-w-full divide-y divide-gray-200 bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-[20%]">Prop</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-[30%]">Type</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-[15%]">Default</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-[35%]">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4"><code className="text-sm font-mono font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">variant</code></td>
                <td className="px-6 py-4"><code className="text-xs font-mono text-red-600">'contained' | 'outlined' | 'text'</code></td>
                <td className="px-6 py-4"><code className="text-xs font-mono text-green-600 bg-green-50 px-2 py-1 rounded">'contained'</code></td>
                <td className="px-6 py-4 text-sm text-gray-600">The variant for all buttons</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ButtonGroupPage;
