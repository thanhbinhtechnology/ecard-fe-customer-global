import type { EditorDrawerId } from './EditorDrawerContext';

interface EditorToolbarProps {
  activeDrawer: EditorDrawerId | null;
  onDrawerChange: (drawerId: EditorDrawerId | null) => void;
}

export function EditorToolbar({ activeDrawer, onDrawerChange }: EditorToolbarProps) {
  const tools: Array<{ id: EditorDrawerId; icon: string; label: string }> = [
    { id: 'components', icon: 'layers', label: 'Thành phần' },
    { id: 'templates', icon: 'style', label: 'Mẫu thiệp' },
    { id: 'images', icon: 'image', label: 'Hình ảnh' },
    { id: 'music', icon: 'library_music', label: 'Âm nhạc' },
    { id: 'widgets', icon: 'tune', label: 'Cấu hình' },
  ];

  const handleToolClick = (toolId: EditorDrawerId) => {
    // Toggle drawer - close if same drawer is clicked, open if different
    onDrawerChange(activeDrawer === toolId ? null : toolId);
  };

  return (
    <aside className="w-24 bg-white border-r border-gray-200 flex flex-col items-center py-8 gap-8 shrink-0">
      {tools.map(tool => (
        <button
          key={tool.id}
          onClick={() => handleToolClick(tool.id)}
          className={`flex flex-col items-center gap-1 group transition-all ${
            activeDrawer === tool.id ? 'text-primary' : 'text-gray-400'
          }`}
        >
          <div className={`size-12 rounded-2xl flex items-center justify-center transition-all group-hover:bg-primary/10 ${
            activeDrawer === tool.id ? 'bg-primary/20' : 'bg-transparent'
          }`}>
            <span className={`material-symbols-outlined text-2xl ${
              activeDrawer === tool.id ? 'icon-filled' : ''
            }`}>{tool.icon}</span>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider">{tool.label}</span>
        </button>
      ))}
      {/* <div className="mt-auto pt-6 border-t border-gray-100 w-full flex justify-center">
        <button className="size-10 text-gray-400 hover:text-primary"><span className="material-symbols-outlined">settings</span></button>
      </div> */}
    </aside>
  );
}
