'use client';

import { useEffect, useMemo, useState } from 'react';
import { Modal, Form, Select, Typography, message, Divider } from 'antd';
import { useRouter } from 'next/navigation';
import { CardTemplatesService } from '@/lib/api/services/CardTemplatesService';

interface CreateCardModalProps {
  open: boolean;
  onClose: () => void;
  onCreated?: (cardId?: string) => void;
}

interface TemplateItem {
  id: string;
  name: string;
  thumbnailUrl?: string;
  dataJson?: Record<string, any>;
}

export default function CreateCardModal({ open, onClose, onCreated }: CreateCardModalProps) {
  const router = useRouter();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [templates, setTemplates] = useState<TemplateItem[]>([]);
  const [templatesLoading, setTemplatesLoading] = useState(false);
  const [mode, setMode] = useState<'choice' | 'fromTemplate' | 'new'>('choice');

  useEffect(() => {
    if (!open) return;

    // Reset state when modal opens
    setMode('choice');
    form.resetFields();

    // Fetch templates when modal opens
    const fetchTemplates = async () => {
      try {
        setTemplatesLoading(true);
        const res = await CardTemplatesService.cardTemplateControllerFindAll({
          page: 1,
          limit: 50,
          status: 'published',
        });
        const data = (res?.data || res)?.items || (Array.isArray(res) ? res : []);
        setTemplates(
          data
            .filter((t: any) => String(t?.status ?? '').toLowerCase() === 'published')
            .map((t: any) => ({
              id: t.id,
              name: t.name,
              thumbnailUrl: t.thumbnailUrl,
              dataJson: t.dataJson,
            }))
        );
      } catch (err) {
        message.error('Không tải được danh sách template');
      } finally {
        setTemplatesLoading(false);
      }
    };

    fetchTemplates();
  }, [open, form]);

  const templateOptions = useMemo(
    () =>
      templates.map((t) => ({
        label: t.name,
        value: t.id,
      })),
    [templates]
  );

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const { templateId } = values as { templateId: string };

      if (!templateId) {
        message.error('Vui lòng chọn template để tạo từ thiệp mẫu');
        return;
      }

      setLoading(true);
      message.success('Đang mở màn hình tạo thiệp');
      onClose();
      onCreated?.();
      router.push(`/cards/new?templateId=${encodeURIComponent(templateId)}`);
    } catch (err: any) {
      const msg = err?.body?.message || err?.message || 'Tạo thiệp thất bại';
      message.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNewCard = async () => {
    try {
      setLoading(true);
      onClose();
      onCreated?.();
      router.push('/cards/new');
    } catch (err: any) {
      const msg = err?.body?.message || err?.message || 'Tạo thiệp thất bại';
      message.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      title={
        mode === 'choice'
          ? 'Tạo thiệp mới'
          : mode === 'fromTemplate'
          ? 'Tạo từ thiệp mẫu'
          : 'Tạo thiệp mới'
      }
      okText={mode === 'fromTemplate' ? 'Tạo theo mẫu' : 'Tạo thiệp'}
      cancelText="Hủy"
      onCancel={onClose}
      onOk={mode === 'choice' ? undefined : handleSubmit}
      confirmLoading={loading}
      destroyOnClose
      footer={
        mode === 'choice'
          ? null
          : undefined
      }
    >
      {mode === 'choice' ? (
        <div>
          <Typography.Paragraph type="secondary">
            Chọn cách bạn muốn tạo thiệp.
          </Typography.Paragraph>
          <Divider style={{ marginTop: 8, marginBottom: 16 }} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              type="button"
              className="border border-dashed border-primary rounded-xl p-4 text-left hover:border-primary hover:bg-primary/5 transition-colors"
              onClick={() => setMode('fromTemplate')}
            >
              <Typography.Title level={5} style={{ marginBottom: 8 }}>
                Tạo từ thiệp mẫu
              </Typography.Title>
              <Typography.Paragraph type="secondary">
                Chọn một mẫu thiệp có sẵn từ thư viện và chỉnh sửa lại theo ý bạn.
              </Typography.Paragraph>
            </button>

            <button
              type="button"
              className="border rounded-xl p-4 text-left hover:border-primary hover:bg-primary/5 transition-colors"
              onClick={handleCreateNewCard}
            >
              <Typography.Title level={5} style={{ marginBottom: 8 }}>
                Tạo thiệp mới
              </Typography.Title>
              <Typography.Paragraph type="secondary">
                Bắt đầu một thiết kế mới từ đầu, không sử dụng mẫu có sẵn.
              </Typography.Paragraph>
            </button>
          </div>
        </div>
      ) : (
        <>
          <Typography.Paragraph type="secondary">
            Chọn một mẫu thiệp có sẵn để tạo nhanh một thiệp mới.
          </Typography.Paragraph>
          <Divider style={{ marginTop: 8, marginBottom: 16 }} />
          <Form form={form} layout="vertical">
            <Form.Item
              name="templateId"
              label="Template"
              rules={[{ required: true, message: 'Vui lòng chọn template' }]}
            >
              <Select
                placeholder="Chọn template"
                options={templateOptions}
                loading={templatesLoading}
                showSearch
                filterOption={(input, option) =>
                  (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                }
              />
            </Form.Item>
          </Form>
        </>
      )}
    </Modal>
  );
}
