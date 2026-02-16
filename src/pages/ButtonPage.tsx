import React, { useState } from 'react';
import { Button } from '@ascent/ui-library';

const ButtonPage: React.FC = () => {
  const [loading, setLoading] = useState(false);

  return (
    <div className="max-w-5xl">
      {/* Page Title */}
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Button</h1>
      <p className="text-xl text-gray-600 mb-12">
        Buttons allow users to take actions, and make choices, with a single tap.
      </p>

      {/* Basic button */}
      <div className="mb-14">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Basic button</h2>
        <p className="text-gray-600 mb-6">
          The Button comes with three variants: text (default), contained, and outlined.
        </p>

        <div className="border border-gray-200 rounded-lg p-10 bg-white mb-4 hover:shadow-sm transition-shadow">
          <div className="flex gap-4 flex-wrap">
            <Button variant="text" color="primary">Text</Button>
            <Button variant="contained" color="primary">Contained</Button>
            <Button variant="outlined" color="primary">Outlined</Button>
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg p-6 overflow-x-auto">
          <pre className="text-gray-100 text-sm font-mono"><code>{`<Button variant="text">Text</Button>
<Button variant="contained">Contained</Button>
<Button variant="outlined">Outlined</Button>`}</code></pre>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-14" />

      {/* Text button */}
      <div className="mb-14">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Text button</h2>
        <p className="text-gray-600 mb-6">
          Text buttons are typically used for less-pronounced actions.
        </p>

        <div className="border border-gray-200 rounded-lg p-10 bg-white mb-4">
          <div className="flex gap-4 flex-wrap">
            <Button variant="text" color="primary">Primary</Button>
            <Button variant="text" color="secondary">Secondary</Button>
            <Button variant="text" disabled>Disabled</Button>
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg p-6 overflow-x-auto">
          <pre className="text-gray-100 text-sm font-mono"><code>{`<Button variant="text" color="primary">Primary</Button>
<Button variant="text" color="secondary">Secondary</Button>
<Button variant="text" disabled>Disabled</Button>`}</code></pre>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-14" />

      {/* Contained button */}
      <div className="mb-14">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Contained button</h2>
        <p className="text-gray-600 mb-6">
          Contained buttons are high-emphasis, distinguished by their use of elevation and fill.
        </p>

        <div className="border border-gray-200 rounded-lg p-10 bg-white mb-4">
          <div className="flex gap-4 flex-wrap">
            <Button variant="contained" color="primary">Primary</Button>
            <Button variant="contained" color="secondary">Secondary</Button>
            <Button variant="contained" color="success">Success</Button>
            <Button variant="contained" color="warning">Warning</Button>
            <Button variant="contained" color="error">Error</Button>
            <Button variant="contained" disabled>Disabled</Button>
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg p-6 overflow-x-auto">
          <pre className="text-gray-100 text-sm font-mono"><code>{`<Button variant="contained" color="primary">Primary</Button>
<Button variant="contained" color="secondary">Secondary</Button>
<Button variant="contained" color="success">Success</Button>
<Button variant="contained" color="warning">Warning</Button>
<Button variant="contained" color="error">Error</Button>`}</code></pre>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-14" />

      {/* Outlined button */}
      <div className="mb-14">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Outlined button</h2>
        <p className="text-gray-600 mb-6">
          Outlined buttons are medium-emphasis buttons with a border.
        </p>

        <div className="border border-gray-200 rounded-lg p-10 bg-white mb-4">
          <div className="flex gap-4 flex-wrap">
            <Button variant="outlined" color="primary">Primary</Button>
            <Button variant="outlined" color="secondary">Secondary</Button>
            <Button variant="outlined" color="success">Success</Button>
            <Button variant="outlined" color="error">Error</Button>
            <Button variant="outlined" disabled>Disabled</Button>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-14" />

      {/* Sizes */}
      <div className="mb-14">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Sizes</h2>
        <p className="text-gray-600 mb-6">
          For larger or smaller buttons, use the size prop.
        </p>

        <div className="border border-gray-200 rounded-lg p-10 bg-white mb-4">
          <div className="flex gap-4 flex-wrap items-center">
            <Button variant="contained" size="small">Small</Button>
            <Button variant="contained" size="medium">Medium</Button>
            <Button variant="contained" size="large">Large</Button>
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg p-6 overflow-x-auto">
          <pre className="text-gray-100 text-sm font-mono"><code>{`<Button size="small">Small</Button>
<Button size="medium">Medium</Button>
<Button size="large">Large</Button>`}</code></pre>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-14" />

      {/* Loading */}
      <div className="mb-14">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Loading</h2>
        <p className="text-gray-600 mb-6">
          Buttons can show loading state when an action is being processed.
        </p>

        <div className="border border-gray-200 rounded-lg p-10 bg-white mb-4">
          <div className="flex gap-4 flex-wrap">
            <Button variant="contained" loading={loading} onClick={() => setLoading(!loading)}>
              {loading ? 'Loading...' : 'Click to Load'}
            </Button>
            <Button variant="outlined" loading>Loading</Button>
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg p-6 overflow-x-auto">
          <pre className="text-gray-100 text-sm font-mono"><code>{`<Button variant="contained" loading>
  Loading
</Button>`}</code></pre>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-14" />

      {/* Buttons with icons */}
      <div className="mb-14">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Buttons with icons and label</h2>
        <p className="text-gray-600 mb-6">
          Sometimes you might want to have icons for certain buttons to enhance the UX.
        </p>

        <div className="border border-gray-200 rounded-lg p-10 bg-white mb-4">
          <div className="flex gap-4 flex-wrap">
            <Button variant="contained" startIcon={<span>🔍</span>}>
              Search
            </Button>
            <Button variant="contained" endIcon={<span>→</span>}>
              Next
            </Button>
            <Button variant="outlined" startIcon={<span>⬇️</span>}>
              Download
            </Button>
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg p-6 overflow-x-auto">
          <pre className="text-gray-100 text-sm font-mono"><code>{`<Button startIcon={<SearchIcon />}>Search</Button>
<Button endIcon={<ArrowIcon />}>Next</Button>`}</code></pre>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-14" />

      {/* Full width */}
      <div className="mb-14">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Full width</h2>
        <p className="text-gray-600 mb-6">
          The fullWidth prop makes the button take up the full width of its container.
        </p>

        <div className="border border-gray-200 rounded-lg p-10 bg-white mb-4">
          <Button variant="contained" color="primary" fullWidth>
            Full Width Button
          </Button>
        </div>

        <div className="bg-gray-900 rounded-lg p-6 overflow-x-auto">
          <pre className="text-gray-100 text-sm font-mono"><code>{`<Button variant="contained" fullWidth>
  Full Width Button
</Button>`}</code></pre>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-14" />

      {/* API Table */}
      <div className="mb-14">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">API</h2>
        <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm">
          <table className="min-w-full divide-y divide-gray-200 bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-[15%]">
                  Prop
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-[35%]">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-[15%]">
                  Default
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-[35%]">
                  Description
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <code className="text-sm font-mono font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                    variant
                  </code>
                </td>
                <td className="px-6 py-4">
                  <code className="text-xs font-mono text-red-600">
                    'text' | 'contained' | 'outlined'
                  </code>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <code className="text-xs font-mono text-green-600 bg-green-50 px-2 py-1 rounded">
                    'contained'
                  </code>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  The variant to use
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <code className="text-sm font-mono font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                    color
                  </code>
                </td>
                <td className="px-6 py-4">
                  <code className="text-xs font-mono text-red-600">
                    'primary' | 'secondary' | 'success' | 'warning' | 'error'
                  </code>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <code className="text-xs font-mono text-green-600 bg-green-50 px-2 py-1 rounded">
                    'primary'
                  </code>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  The color of the button
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <code className="text-sm font-mono font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                    size
                  </code>
                </td>
                <td className="px-6 py-4">
                  <code className="text-xs font-mono text-red-600">
                    'small' | 'medium' | 'large'
                  </code>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <code className="text-xs font-mono text-green-600 bg-green-50 px-2 py-1 rounded">
                    'medium'
                  </code>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  The size of the button
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <code className="text-sm font-mono font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                    disabled
                  </code>
                </td>
                <td className="px-6 py-4">
                  <code className="text-xs font-mono text-red-600">
                    boolean
                  </code>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <code className="text-xs font-mono text-green-600 bg-green-50 px-2 py-1 rounded">
                    false
                  </code>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  If true, the button will be disabled
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <code className="text-sm font-mono font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                    loading
                  </code>
                </td>
                <td className="px-6 py-4">
                  <code className="text-xs font-mono text-red-600">
                    boolean
                  </code>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <code className="text-xs font-mono text-green-600 bg-green-50 px-2 py-1 rounded">
                    false
                  </code>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  If true, the button will show a loading state
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <code className="text-sm font-mono font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                    fullWidth
                  </code>
                </td>
                <td className="px-6 py-4">
                  <code className="text-xs font-mono text-red-600">
                    boolean
                  </code>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <code className="text-xs font-mono text-green-600 bg-green-50 px-2 py-1 rounded">
                    false
                  </code>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  If true, the button will take up the full width
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <code className="text-sm font-mono font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                    startIcon
                  </code>
                </td>
                <td className="px-6 py-4">
                  <code className="text-xs font-mono text-red-600">
                    ReactNode
                  </code>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-400">
                  -
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  Element placed before the children
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <code className="text-sm font-mono font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                    endIcon
                  </code>
                </td>
                <td className="px-6 py-4">
                  <code className="text-xs font-mono text-red-600">
                    ReactNode
                  </code>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-400">
                  -
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  Element placed after the children
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <code className="text-sm font-mono font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                    onClick
                  </code>
                </td>
                <td className="px-6 py-4">
                  <code className="text-xs font-mono text-red-600">
                    (event) ={'>'} void
                  </code>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-400">
                  -
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  Callback fired when button is clicked
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ButtonPage;
