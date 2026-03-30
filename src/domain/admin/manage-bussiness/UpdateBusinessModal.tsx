'use client';

import { Button, Form, Input, Modal, Row, Col } from 'antd';
import { BusinessItem } from '@/domain/admin/manage-bussiness/types';
import { UpdateBusinessDto } from '@/lib/api/models/UpdateBusinessDto';

interface UpdateBusinessModalProps {
  open: boolean;
  loading: boolean;
  data: BusinessItem | null;
  onCancel: () => void;
  onSubmit: (values: UpdateBusinessDto & { slug?: string }) => Promise<void>;
}

export default function UpdateBusinessModal({
  open,
  loading,
  data,
  onCancel,
  onSubmit,
}: UpdateBusinessModalProps) {
  const [form] = Form.useForm<UpdateBusinessDto & { slug?: string }>();

  return (
    <Modal
      title="Cập nhật thông tin doanh nghiệp"
      open={open}
      onCancel={onCancel}
      destroyOnClose
      footer={null}
      afterOpenChange={(visible) => {
        if (visible && data) {
          form.setFieldsValue({
            slug: data.slug,
            companyName: data.companyName,
            businessCode: data.businessCode,
            taxCode: data.taxCode,
            phone: data.phone,
            website: data.website,
            address: data.address,
            contactPersonName: data.contactPersonName,
            contactPersonPhone: data.contactPersonPhone,
            contactPersonEmail: data.contactPersonEmail,
          });
        }
      }}
    >
      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        size="large"
        onFinish={onSubmit}
      >
        <Row gutter={12}>
          <Col xs={24} md={12}>
            <Form.Item
              label="Slug"
              name="slug"
              rules={[
                { required: true, message: 'Vui lòng nhập slug' },
                {
                  pattern: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                  message: 'Slug chỉ gồm chữ thường, số và dấu gạch ngang',
                },
              ]}
            >
              <Input placeholder="vi-du-doanh-nghiep" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              label="Tên công ty"
              name="companyName"
              rules={[{ required: true, message: 'Vui lòng nhập tên công ty' }]}
            >
              <Input placeholder="Tên công ty" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={12}>
          <Col xs={24} md={12}>
            <Form.Item label="Mã doanh nghiệp" name="businessCode">
              <Input placeholder="Mã doanh nghiệp" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item label="Mã số thuế" name="taxCode">
              <Input placeholder="Mã số thuế" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={12}>
          <Col xs={24} md={12}>
            <Form.Item label="Số điện thoại" name="phone">
              <Input placeholder="0901234567" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item label="Website" name="website">
              <Input placeholder="https://example.com" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item label="Địa chỉ" name="address">
          <Input placeholder="Địa chỉ doanh nghiệp" />
        </Form.Item>

        <Row gutter={12}>
          <Col xs={24} md={8}>
            <Form.Item label="Người liên hệ" name="contactPersonName">
              <Input placeholder="Nguyễn Văn A" />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item label="SĐT liên hệ" name="contactPersonPhone">
              <Input placeholder="0901234567" />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item label="Email liên hệ" name="contactPersonEmail" rules={[{ type: 'email', message: 'Email không hợp lệ' }]}>
              <Input placeholder="contact@example.com" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item style={{ marginBottom: 0 }}>
          <div className="flex justify-end gap-2">
            <Button onClick={onCancel}>Hủy</Button>
            <Button type="primary" htmlType="submit" loading={loading}>
              Lưu thay đổi
            </Button>
          </div>
        </Form.Item>
      </Form>
    </Modal>
  );
}
