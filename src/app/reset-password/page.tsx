'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Alert, Button, Card, Form, Input, Result, Typography, message } from 'antd';
import { LockOutlined } from '@ant-design/icons';
import { AuthenticationService } from '@/lib/api/services/AuthenticationService';
import { ApiError } from '@/lib/api/core/ApiError';

interface ResetPasswordFormValues {
  newPassword: string;
  confirmPassword: string;
}

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = useMemo(() => searchParams.get('token')?.trim() || '', [searchParams]);

  const [form] = Form.useForm<ResetPasswordFormValues>();
  const [messageApi, messageContext] = message.useMessage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [requestError, setRequestError] = useState<string | null>(null);

  const handleSubmit = async (values: ResetPasswordFormValues) => {
    if (!token) {
      setRequestError('Liên kết không hợp lệ hoặc thiếu mã xác thực.');
      return;
    }

    setIsSubmitting(true);
    setRequestError(null);

    try {
      await AuthenticationService.authControllerResetPassword({
        requestBody: {
          token,
          newPassword: values.newPassword,
        },
      });

      setIsSuccess(true);
      messageApi.success('Mật khẩu đã được cập nhật thành công.');
      form.resetFields();
    } catch (err) {
      if (err instanceof ApiError && err.status === 400) {
        setRequestError('Liên kết đặt lại mật khẩu không hợp lệ hoặc đã hết hạn.');
      } else {
        setRequestError('Không thể đặt lại mật khẩu lúc này. Vui lòng thử lại sau.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <Result
          status="warning"
          title="Liên kết không hợp lệ"
          subTitle="Vui lòng kiểm tra lại đường dẫn trong email đặt lại mật khẩu."
          extra={
            <Button type="primary" onClick={() => router.push('/studio/auth')}>
              Quay lại đăng nhập
            </Button>
          }
        />
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        {messageContext}
        <Result
          status="success"
          title="Đặt lại mật khẩu thành công"
          subTitle="Bạn có thể đăng nhập lại bằng mật khẩu mới."
          extra={
            <Button type="primary" onClick={() => router.push('/studio/auth')}>
              Đăng nhập ngay
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      {messageContext}

      <Card
        bordered={false}
        className="w-full max-w-[460px]"
        styles={{
          body: {
            padding: 28,
          },
        }}
      >
        <Typography.Title level={3} style={{ marginTop: 0, marginBottom: 6 }}>
          Đặt lại mật khẩu
        </Typography.Title>

        <Typography.Paragraph type="secondary" style={{ marginBottom: 20 }}>
          Vui lòng nhập mật khẩu mới cho tài khoản của bạn.
        </Typography.Paragraph>

        {requestError && (
          <Alert
            type="error"
            showIcon
            message={requestError}
            style={{ marginBottom: 16 }}
          />
        )}

        <Form<ResetPasswordFormValues>
          form={form}
          layout="vertical"
          requiredMark={false}
          size="large"
          onFinish={handleSubmit}
        >
          <Form.Item
            label="Mật khẩu mới"
            name="newPassword"
            rules={[
              { required: true, message: 'Vui lòng nhập mật khẩu mới' },
              { min: 6, message: 'Mật khẩu tối thiểu 6 ký tự' },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: '#94a3b8' }} />}
              placeholder="Nhập mật khẩu mới"
            />
          </Form.Item>

          <Form.Item
            label="Xác nhận mật khẩu"
            name="confirmPassword"
            dependencies={['newPassword']}
            rules={[
              { required: true, message: 'Vui lòng xác nhận mật khẩu' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('newPassword') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('Mật khẩu xác nhận không khớp'));
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: '#94a3b8' }} />}
              placeholder="Nhập lại mật khẩu mới"
            />
          </Form.Item>

          <Form.Item style={{ marginBottom: 10 }}>
            <Button type="primary" htmlType="submit" block loading={isSubmitting}>
              Cập nhật mật khẩu
            </Button>
          </Form.Item>
        </Form>

        <Typography.Text type="secondary">
          Quay lại trang <Link href="/studio/auth">đăng nhập</Link>
        </Typography.Text>
      </Card>
    </div>
  );
}
