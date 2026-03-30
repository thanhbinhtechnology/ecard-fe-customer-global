'use client';

import { Button, Card, Col, Form, Input, Row, Space, Typography } from 'antd';
import { CreateBusinessDto } from '@/lib/api/models/CreateBusinessDto';

export interface CreateBusinessFormValues extends CreateBusinessDto {
  slug: string;
}

interface CreateBusinessFormProps {
  loading: boolean;
  onSubmit: (values: CreateBusinessFormValues) => Promise<void>;
  onCancel: () => void;
}

export default function CreateBusinessForm({ loading, onSubmit, onCancel }: CreateBusinessFormProps) {
  const [form] = Form.useForm<CreateBusinessFormValues>();

  const handleFinish = async (values: CreateBusinessFormValues) => {
    await onSubmit(values);
  };

  return (
    <Card bordered={false} className="shadow-sm" styles={{ body: { padding: 24 } }}>
      <Typography.Title level={4} style={{ marginTop: 0, marginBottom: 4 }}>
        Tạo doanh nghiệp mới
      </Typography.Title>
      <Typography.Paragraph type="secondary" style={{ marginBottom: 20 }}>
        Khởi tạo tài khoản doanh nghiệp để quản lý mẫu thiệp, khách hàng và đơn hàng.
      </Typography.Paragraph>

      <Form<CreateBusinessFormValues>
        layout="vertical"
        form={form}
        requiredMark={false}
        size="large"
        onFinish={handleFinish}
      >
        <Row gutter={16}>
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
              <Input placeholder="Ví dụ: Công ty TNHH ABC" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Form.Item
              label="Email đăng nhập"
              name="email"
              rules={[
                { required: true, message: 'Vui lòng nhập email đăng nhập' },
                { type: 'email', message: 'Email không hợp lệ' },
              ]}
            >
              <Input placeholder="contact@company.com" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Form.Item
              label="Mật khẩu"
              name="password"
              rules={[
                { required: true, message: 'Vui lòng nhập mật khẩu' },
                { min: 6, message: 'Mật khẩu tối thiểu 6 ký tự' },
              ]}
            >
              <Input.Password placeholder="Tối thiểu 6 ký tự" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              label="Mã số thuế"
              name="taxCode"
            >
              <Input placeholder="Nhập mã số thuế" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Form.Item label="Mã doanh nghiệp" name="businessCode">
              <Input placeholder="Nhập mã doanh nghiệp" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item label="Số điện thoại" name="phone">
              <Input placeholder="Ví dụ: 0901234567" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Form.Item
              label="Người liên hệ"
              name="contactPersonName"
              rules={[{ required: true, message: 'Vui lòng nhập tên người liên hệ' }]}
            >
              <Input placeholder="Nguyễn Văn A" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item label="SĐT người liên hệ" name="contactPersonPhone">
              <Input placeholder="Ví dụ: 0911222333" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Form.Item label="Email người liên hệ" name="contactPersonEmail" rules={[{ type: 'email', message: 'Email không hợp lệ' }]}>
              <Input placeholder="person@company.com" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item label="Website" name="website">
              <Input placeholder="https://company.com" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item label="Địa chỉ" name="address">
          <Input placeholder="Địa chỉ doanh nghiệp" />
        </Form.Item>

        <Form.Item label="Mô tả" name="description">
          <Input.TextArea rows={4} placeholder="Mô tả ngắn về doanh nghiệp" />
        </Form.Item>

        <Space size={10}>
          <Button type="primary" htmlType="submit" loading={loading}>
            Tạo doanh nghiệp
          </Button>
          <Button onClick={onCancel}>Hủy</Button>
        </Space>
      </Form>
    </Card>
  );
}
