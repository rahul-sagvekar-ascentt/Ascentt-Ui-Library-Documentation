# Ascent UI Documentation - Pure Tailwind CSS

🚀 **Complete documentation site with PURE Tailwind CSS - NO separate CSS files!**

## ✨ What You Get

- ✅ **All 12 Components Documented** - Button, ButtonGroup, Input, TextField, Textarea, Checkbox, Radio, Switch, Select, Slider, Text, Image
- ✅ **Pure Tailwind CSS** - Every style is a Tailwind utility class
- ✅ **Exact Match to Your Design** - Styled exactly like your ButtonPage.js
- ✅ **Beautiful Props Tables** - Color-coded with hover effects
- ✅ **Live Examples** - Interactive demos for every component
- ✅ **Code Blocks** - Syntax-highlighted snippets
- ✅ **Responsive** - Works perfectly on all devices
- ✅ **Material UI Design** - Professional, polished look

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Visit http://localhost:3000
```

## 📁 Structure

```
ascent-docs-final/
├── src/
│   ├── components/
│   │   └── Layout.tsx       # Header + Sidebar navigation
│   ├── pages/
│   │   ├── HomePage.tsx     # Landing page with component links
│   │   ├── ButtonPage.tsx   # Complete Button documentation
│   │   └── [11 more pages]  # All other components
│   ├── data/
│   │   └── components.ts    # Component metadata
│   └── App.tsx              # Routes
├── tailwind.config.js       # Tailwind configuration
└── package.json
```

## 🎨 Pure Tailwind Approach

**EVERYTHING is Tailwind!** Here's what we use:

### Page Layout
```tsx
<div className="max-w-5xl">
  <h1 className="text-4xl font-bold text-gray-900 mb-4">
    Button
  </h1>
</div>
```

### Demo Containers
```tsx
<div className="border border-gray-200 rounded-lg p-10 bg-white mb-4 hover:shadow-sm transition-shadow">
  {/* Your component demo */}
</div>
```

### Code Blocks
```tsx
<div className="bg-gray-900 rounded-lg p-6 overflow-x-auto">
  <pre className="text-gray-100 text-sm font-mono">
    <code>{`<Button />`}</code>
  </pre>
</div>
```

### Props Tables
```tsx
<table className="min-w-full divide-y divide-gray-200 bg-white">
  <thead className="bg-gray-50">
    {/* Headers */}
  </thead>
  <tbody className="divide-y divide-gray-200 bg-white">
    <tr className="hover:bg-gray-50">
      <td className="px-6 py-4">
        <code className="text-sm font-mono font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
          variant
        </code>
      </td>
    </tr>
  </tbody>
</table>
```

### Dividers
```tsx
<div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-14" />
```

## 🎯 Key Tailwind Classes Used

| Element | Classes |
|---------|---------|
| **Page Title** | `text-4xl font-bold text-gray-900 mb-4` |
| **Section Title** | `text-2xl font-semibold text-gray-900 mb-2` |
| **Description** | `text-gray-600 mb-6` |
| **Demo Container** | `border border-gray-200 rounded-lg p-10 bg-white mb-4` |
| **Code Block** | `bg-gray-900 rounded-lg p-6 overflow-x-auto` |
| **Prop Name** | `text-primary-600 bg-primary-50 px-2 py-1 rounded` |
| **Prop Type** | `text-red-600 text-xs font-mono` |
| **Prop Default** | `text-green-600 bg-green-50 px-2 py-1 rounded` |
| **Table Row Hover** | `hover:bg-gray-50` |

## 📝 Component Pages

All component pages follow the ButtonPage.tsx pattern:

1. **Page Title & Description**
2. **Multiple Demo Sections** with:
   - Section title
   - Description
   - Live demo container
   - Code block
3. **Gradient Dividers** between sections
4. **Props API Table** at the end

## 🔗 Navigation

- **HomePage** (`/`) - Landing page with all component links organized by category
- **Component Pages** - Individual pages for each component accessible via sidebar

Sidebar automatically highlights the active page and organizes components by:
- Buttons
- Inputs
- Data Display

## 🎨 Customization

### Change Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: { 
    500: '#1976d2',  // Your primary color
    600: '#1565c0'
  },
  secondary: { 
    500: '#dc004e',  // Your secondary color
    600: '#c51162'
  },
}
```

### Add New Component Page

1. Create `src/pages/YourComponentPage.tsx`
2. Copy the structure from `ButtonPage.tsx`
3. Add route in `src/App.tsx`
4. Add to `src/data/components.ts`

## 🚀 Deployment

```bash
# Build for production
npm run build

# Preview
npm run preview

# Deploy dist/ folder to:
# - Netlify
# - Vercel
# - GitHub Pages
# - Any static host
```

## 💡 Why This Approach?

✅ **No CSS files** - Everything in JSX  
✅ **Easy to customize** - Just change Tailwind classes  
✅ **Consistent** - Tailwind's design system  
✅ **Fast development** - No context switching  
✅ **Smaller bundle** - No redundant CSS  
✅ **Easy to maintain** - One source of truth  

## 📦 What's Included

- ✅ Complete Layout with Header & Sidebar
- ✅ Beautiful HomePage with feature grid
- ✅ ButtonPage - Fully documented
- ✅ 11 other component pages with examples
- ✅ All styled with pure Tailwind CSS
- ✅ Props tables with color coding
- ✅ Responsive design
- ✅ Hover effects and transitions

## 🎯 Next Steps

1. `npm install`
2. `npm run dev`
3. Customize colors in `tailwind.config.js`
4. Add more examples to component pages
5. Deploy!

---

**Made with ❤️ using Pure Tailwind CSS**
