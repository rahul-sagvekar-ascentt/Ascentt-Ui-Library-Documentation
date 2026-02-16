import React from "react";

const buttonGroupApi = [
  {
    name: "variant",
    type: "'contained' | 'outlined' | 'text'",
    default: "'contained'",
    description:
      "The variant applied to all buttons in the group unless overridden by individual buttons.",
  },
  {
    name: "color",
    type: "'primary' | 'secondary' | 'error' | 'success' | 'warning'",
    default: "'primary'",
    description:
      "The color applied to all buttons in the group unless overridden by individual buttons.",
  },
  {
    name: "size",
    type: "'small' | 'medium' | 'large'",
    default: "'medium'",
    description:
      "The size applied to all buttons in the group unless overridden by individual buttons.",
  },
  {
    name: "orientation",
    type: "'horizontal' | 'vertical'",
    default: "'horizontal'",
    description: "Defines the layout direction of the buttons.",
  },
  {
    name: "fullWidth",
    type: "boolean",
    default: "false",
    description:
      "If true, the ButtonGroup takes the full width of its container and passes fullWidth to children.",
  },
  {
    name: "disabled",
    type: "boolean",
    default: "false",
    description:
      "If true, disables all buttons unless overridden individually.",
  },
  {
    name: "className",
    type: "string",
    default: "''",
    description: "Additional CSS classes applied to the root element.",
  },
  {
    name: "children",
    type: "React.ReactNode",
    default: "-",
    description: "The content of the component. Typically Button components.",
  },
  {
    name: "...props",
    type: "HTMLAttributes<HTMLDivElement>",
    default: "-",
    description:
      "Additional props applied to the root div element (id, style, event handlers, etc.).",
  },
];

const ButtonGroupPage: React.FC = () => {
  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-10">
      {/* Page Title */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">ButtonGroup</h1>
        <p className="text-gray-600 text-base">
          The ButtonGroup component groups multiple buttons together and applies
          consistent styling and behavior.
        </p>
      </div>

      {/* API Section */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h2 className="text-xl font-semibold text-gray-800">API</h2>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            {/* Table Head */}
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-6 py-3 text-sm font-semibold text-gray-700">
                  Prop
                </th>
                <th className="text-left px-6 py-3 text-sm font-semibold text-gray-700">
                  Type
                </th>
                <th className="text-left px-6 py-3 text-sm font-semibold text-gray-700">
                  Default
                </th>
                <th className="text-left px-6 py-3 text-sm font-semibold text-gray-700">
                  Description
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {buttonGroupApi.map((prop, index) => (
                <tr
                  key={prop.name}
                  className={`
                    border-b border-gray-100
                    hover:bg-gray-50
                    transition-colors
                  `}
                >
                  {/* Prop Name */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <code className="text-sm font-mono font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                      {prop.name}
                    </code>
                  </td>

                  {/* Type */}
                  <td className="px-6 py-4">
                    <code className="text-xs font-mono text-red-600">
                      {prop.type}
                    </code>
                  </td>

                  {/* Default */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <code className="text-xs font-mono text-green-600 bg-green-50 px-2 py-1 rounded">
                      {prop.default}
                    </code>
                  </td>

                  {/* Description */}
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {prop.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ButtonGroupPage;
