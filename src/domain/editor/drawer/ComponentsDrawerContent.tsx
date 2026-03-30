'use client';

import { Component, memo, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Empty, Image, Spin, Tooltip } from 'antd';
import { TEMPLATE_COMPONENTS } from '@/constants/template.constant';
import { ETemplateComponentType } from '@/enums/template.enum';
import type { ITemplateComponent } from '@/types/template.interface';

type ComponentsDrawerContentProps = {
  onPreview: (componentId: string) => void;
};

type TemplateComponent = ITemplateComponent;

type PreviewErrorBoundaryProps = {
  fallback: ReactNode;
  children: ReactNode;
};

type PreviewErrorBoundaryState = {
  hasError: boolean;
};

class PreviewErrorBoundary extends Component<PreviewErrorBoundaryProps, PreviewErrorBoundaryState> {
  constructor(props: PreviewErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const getExportName = (templateId: string): string => {
  const parts = String(templateId).split('_');
  if (parts.length === 0) return String(templateId);

  const numberPart = parts[parts.length - 1] || '';
  const nameParts = parts.slice(0, -1);
  const pascal = nameParts
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join('');
  const digits = numberPart.replace(/[^0-9]/g, '');

  return `${pascal}${digits}`;
};

const PreviewFallback = ({ image }: { image?: string }) => {
  if (image) {
    return (
      <div className="h-full w-full bg-gray-100">
        <Image
          src={image}
          alt="Component preview"
          preview={false}
          className="h-full w-full object-cover"
          fallback="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='360' height='480' viewBox='0 0 360 480'%3E%3Crect width='360' height='480' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-size='16' font-family='Arial'%3ENo Preview%3C/text%3E%3C/svg%3E"
        />
      </div>
    );
  }

  return (
    <div className="flex h-full items-center justify-center bg-gray-50">
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description={<span className="text-xs text-gray-400">Không có ảnh</span>}
      />
    </div>
  );
};

const ComponentPreview = memo(function ComponentPreview({
  component,
}: {
  component: TemplateComponent;
}) {
  const [PreviewComponent, setPreviewComponent] = useState<((props: any) => JSX.Element) | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let mounted = true;

    const loadPreview = async () => {
      setIsLoading(true);
      setHasError(false);
      try {
        const mod = await component.import();
        const exportName = getExportName(component.id);
        const Comp = mod?.[exportName] || mod?.default || mod?.[Object.keys(mod || {})[0]];

        if (!Comp) {
          throw new Error('Preview component export not found');
        }

        if (mounted) {
          setPreviewComponent(() => Comp);
        }
      } catch {
        if (mounted) {
          setHasError(true);
          setPreviewComponent(null);
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    };

    loadPreview();

    return () => {
      mounted = false;
    };
  }, [component]);

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center bg-gray-50">
        <Spin size="small" />
      </div>
    );
  }

  if (hasError || !PreviewComponent) {
    return <PreviewFallback image={component.image} />;
  }

  return (
    <div className="h-full w-full overflow-hidden bg-white">
      <div className="w-[200%] origin-top-left scale-50 pointer-events-none" style={{ marginTop: "-15%" }}>
        <PreviewErrorBoundary fallback={<PreviewFallback image={component.image} />}>
          <PreviewComponent {...(component.defaultProps || {})} />
        </PreviewErrorBoundary>
      </div>
    </div>
  );
});

const TYPE_LABELS: Record<string, string> = {
  [ETemplateComponentType.BANNER]: 'Bìa thiệp',
  [ETemplateComponentType.ALBUM]: 'Bộ sưu tập ảnh',
  [ETemplateComponentType.THANKS]: 'Lời cảm ơn',
  [ETemplateComponentType.FORM_SUBMIT]: 'Xác nhận tham dự',
};

const ComponentItem = memo(function ComponentItem({
  component,
  onPreview,
}: {
  component: TemplateComponent;
  onPreview: (id: string) => void;
}) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('componentId', component.id);
    e.dataTransfer.effectAllowed = 'copy';

    const dragPreview = e.currentTarget.cloneNode(true) as HTMLElement;
    dragPreview.style.position = 'absolute';
    dragPreview.style.top = '-9999px';
    dragPreview.style.width = `${e.currentTarget.offsetWidth}px`;
    dragPreview.style.opacity = '0.92';
    dragPreview.style.transform = 'rotate(-2deg)';
    dragPreview.style.boxShadow = '0 14px 28px rgba(0,0,0,0.2)';
    dragPreview.style.borderRadius = '12px';
    document.body.appendChild(dragPreview);

    e.dataTransfer.setDragImage(dragPreview, e.currentTarget.offsetWidth / 2, 16);

    setTimeout(() => {
      if (dragPreview.parentNode) {
        document.body.removeChild(dragPreview);
      }
    }, 0);

    setIsDragging(true);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={`group cursor-grab active:cursor-grabbing rounded-xl overflow-hidden bg-white border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all duration-200 ${
        isDragging ? 'scale-95 opacity-50 shadow-2xl' : ''
      }`}
    >
      {/* Preview */}
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-50">
        <ComponentPreview component={component} />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200" />

        {/* Preview button */}
        <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200 ease-out">
          <button
            onClick={(e) => { e.stopPropagation(); onPreview(component.id); }}
            className="w-full py-2 bg-white/95 backdrop-blur-sm rounded-lg text-xs font-medium text-gray-700 shadow-sm hover:bg-white hover:shadow-md active:scale-[0.97] transition-all duration-150 flex items-center justify-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[14px]">visibility</span>
            Xem trước
          </button>
        </div>
      </div>

      {/* Info with tooltip */}
      <Tooltip title={component.description} placement="bottom" mouseEnterDelay={0.5}>
        <div className="px-2.5 py-2">
          <p className="text-[11px] font-medium text-gray-800 truncate">
            {component.name}
          </p>
          {component.description && (
            <p className="text-[10px] text-gray-400 truncate mt-0.5">
              {component.description}
            </p>
          )}
        </div>
      </Tooltip>
    </div>
  );
});

export function ComponentsDrawerContent({ onPreview }: ComponentsDrawerContentProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');

  const componentTypes = useMemo(
    () =>
      (Object.keys(TEMPLATE_COMPONENTS) as ETemplateComponentType[]).filter(
        (type) => type !== ETemplateComponentType.MUSIC_ICON
      ),
    []
  );

  const typeOptions = useMemo(
    () => [
      { value: 'all', label: 'Tất cả' },
      ...componentTypes.map((type) => ({
        value: type,
        label: TYPE_LABELS[type] || type,
      })),
    ],
    [componentTypes]
  );

  const filteredComponents = useMemo(() => {
    const result: Record<string, TemplateComponent[]> = {};

    componentTypes.forEach((type) => {
      const components = (TEMPLATE_COMPONENTS[type] || []) as TemplateComponent[];
      const filtered = components.filter((comp) =>
        String(comp.name || '')
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
      );

      if (filtered.length > 0 && (selectedType === 'all' || selectedType === type)) {
        result[type] = filtered;
      }
    });

    return result;
  }, [searchQuery, selectedType, componentTypes]);

  const hasResults = Object.keys(filteredComponents).length > 0;

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="shrink-0 px-4 pt-4 pb-3 space-y-3">
        {/* Search */}
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[18px]">search</span>
          <input
            type="text"
            placeholder="Tìm thành phần..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-gray-400 focus:bg-white transition-colors placeholder:text-gray-400"
          />
        </div>

        {/* Type tabs */}
        <div className="flex gap-1 flex-wrap">
          {typeOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setSelectedType(opt.value)}
              className={`px-3 py-1.5 text-[11px] font-medium rounded-lg transition-all duration-150 ${
                selectedType === opt.value
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-500 hover:text-gray-700 hover:bg-gray-150'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-8">
        {!hasResults ? (
          <div className="flex h-full items-center justify-center">
            <div className="text-center text-gray-400 space-y-2">
              <span className="material-symbols-outlined text-4xl">search_off</span>
              <p className="text-sm">Không tìm thấy thành phần</p>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {Object.entries(filteredComponents).map(([type, components]) => (
              <section key={type}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    {TYPE_LABELS[type] || type}
                  </span>
                  <span className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-md">
                    {components.length}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {components.map((component) => (
                    <ComponentItem key={component.id} component={component} onPreview={onPreview} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
