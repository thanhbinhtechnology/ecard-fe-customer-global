'use client';

import { useState, useEffect } from 'react';
import { message, Spin } from 'antd';
import { LoadingOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import MusicToggle from "@/components/common/MusicToggle";
import { TemplateRenderer } from "@/domain/editor/TemplateRenderer";
import { ETemplateId } from "@/enums/template.enum";
import type { ITemplateComponentInstance } from "@/types/template.interface";
import { CardTemplatesService } from '@/lib/api/services/CardTemplatesService';

interface PageProps {
  templateId: string;
}

export default function ProfileTemplate({ templateId }: PageProps) {
  const router = useRouter();
  const [templateInfo, setTemplateInfo] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!templateId) return;

    const fetchTemplate = async () => {
      try {
        setLoading(true);
        const response = await CardTemplatesService.cardTemplateControllerFindOne({
          id: templateId,
        });

        const data = response.data || response;
        
        // Parse components if they're stored as string
        let components = data.dataJson?.components;
        if (typeof components === 'string') {
          try {
            components = JSON.parse(components);
          } catch (err) {
            console.error('Failed to parse components:', err);
            components = [];
          }
        }

        setTemplateInfo({
          id: data.id,
          name: data.name,
          description: data.description,
          components: components || [],
          music: data.music || "https://template.thiepthanhbinh.com/music/mot-doi.mp3",
          background: data.background || "#ffffff",
          themeColor: data.themeColor || "#ff0000",
          thumbnailUrl: data.thumbnailUrl,
        });
      } catch (error) {
        console.error('Failed to fetch template:', error);
        message.error('Không thể tải thông tin mẫu thiệp');
      } finally {
        setLoading(false);
      }
    };

    fetchTemplate();
  }, [templateId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Spin indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />} />
      </div>
    );
  }

  if (!templateInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Không tìm thấy mẫu thiệp</h1>
          <p className="text-gray-600">Vui lòng kiểm tra lại đường dẫn</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      {/* <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-3 md:py-4 flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeftOutlined />
            <span className="hidden sm:inline">Quay lại</span>
          </button>
          <div className="flex-1">
            <h1 className="text-xl md:text-2xl font-bold text-gray-900">
              {templateInfo.name}
            </h1>
            {templateInfo.description && (
              <p className="text-sm text-gray-600 mt-1 line-clamp-1">
                {templateInfo.description}
              </p>
            )}
          </div>
        </div>
      </header> */}

      {/* Template Preview */}
      <main className="container mx-auto flex justify-center">
        <div
          className="relative bg-white max-w-full overflow-x-hidden shadow-2xl"
          style={{
            maxWidth: '420px',
          }}
        >
          <div
            className="w-full"
            style={{
              ...(templateInfo.background?.startsWith("http")
                ? {
                    backgroundImage: `url('${templateInfo.background}')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }
                : {
                    backgroundColor: templateInfo.background || "#ffffff",
                  }),
            }}
          >
            <MusicToggle
              audioSrc={templateInfo.music}
              gifSrc="https://res.cloudinary.com/denx0k0rk/image/upload/v1762792225/gif-nhacgreen_x5skhu.gif"
              autoPlay={false}
            />

            {/* Render template components */}
            {Array.isArray(templateInfo.components) && templateInfo.components.map((component: ITemplateComponentInstance, index: number) => (
              <TemplateRenderer
                key={component.id}
                componentId={component.id}
                templateId={component.key as ETemplateId}
                props={
                  component.key === ETemplateId.FORM_SUBMIT_001
                    ? { ...component.props, allowWeddingFormSubmit: false }
                    : component.props
                }
                isFirst={index === 0}
                isLast={index === templateInfo.components.length - 1}
                readonly
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}