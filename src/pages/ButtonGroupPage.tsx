import React from "react";
import { ButtonGroup, Button } from "@ascent/ui-library";

const ButtonGroupPage: React.FC = () => {
  // ButtonGroupPage.tsx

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

  return (
    <div className="max-w-5xl">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">ButtonGroup</h1>
      <p className="text-xl text-gray-600 mb-12">
        Documentation for ButtonGroup component.
      </p>

      <div className="mb-14">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">
          Basic Example
        </h2>

        <div className="border border-gray-200 rounded-lg p-10 bg-white mb-4">
          <div className="border border-gray-200 rounded-lg p-10 bg-white mb-4">
            <div className="flex flex-col gap-4">
              <ButtonGroup
                variant="outlined"
                aria-label="Basic button group"
                size="large"
              >
                <Button>One</Button>
                <Button>Two</Button>
                <Button>Three</Button>
              </ButtonGroup>

              <ButtonGroup variant="text" aria-label="Basic button group">
                <Button>One</Button>
                <Button>Two</Button>
                <Button>Three</Button>
              </ButtonGroup>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 rounded-lg p-6 overflow-x-auto">
          <pre className="text-gray-100 text-sm font-mono">
            <code>{`
            <div className="border border-gray-200 rounded-lg p-10 bg-white mb-4">
              <div className="flex flex-col gap-4">
                
                <ButtonGroup variant="outlined" aria-label="Basic button group">
                  <Button>One</Button>
                  <Button>Two</Button>
                  <Button>Three</Button>
                </ButtonGroup>

                <ButtonGroup variant="text" aria-label="Basic button group">
                  <Button>One</Button>
                  <Button>Two</Button>
                  <Button>Three</Button>
                </ButtonGroup>

              </div>
            </div>

            `}</code>
          </pre>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-14" />

      <div className="mb-14">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">API</h2>
        <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm">
          <table className="min-w-full divide-y divide-gray-200 bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-[20%]">
                  Prop
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-[30%]">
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
            <tbody>
              {buttonGroupApi.map((prop) => (
                <tr key={prop.name}>
                  {/* <td className="font-medium">{prop.name}</td> */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <code className="text-sm font-mono font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                      {prop.name}
                    </code>
                  </td>
                  <td className="px-6 py-4">
                    <code className="text-xs font-mono text-red-600">
                      {prop.type}
                    </code>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <code className="text-xs font-mono text-green-600 bg-green-50 px-2 py-1 rounded">
                      {prop.default}
                    </code>
                  </td>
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
