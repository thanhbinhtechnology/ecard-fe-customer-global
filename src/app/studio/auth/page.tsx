'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Alert,
  Button,
  ConfigProvider,
  Form,
  Input,
  Modal,
  Typography,
  message,
} from 'antd';
import {
  MailOutlined,
  LockOutlined,
  UserOutlined,
  PhoneOutlined,
  ArrowRightOutlined,
  CheckCircleFilled,
} from '@ant-design/icons';
import { useAuth } from '@/hooks/useAuth';
import { ApiError } from '@/lib/api/core/ApiError';

type AuthMode = 'login' | 'register';

interface AuthFormValues {
  email: string;
  password: string;
  fullName?: string;
  phone?: string;
}

interface ForgotPasswordFormValues {
  forgotEmail: string;
}

const FEATURES = [
  'Quản lý doanh nghiệp chuyên nghiệp',
  'Phân quyền rõ ràng: Admin · Doanh nghiệp · Nhân viên',
  'Theo dõi trạng thái đơn hàng theo thời gian thực',
  'Tối ưu quy trình từ tạo mẫu đến bàn giao',
];

const FORGOT_PASSWORD_COOLDOWN_SECONDS = 60;
const FORGOT_PASSWORD_COOLDOWN_KEY = 'auth_forgot_password_cooldown_until';

export default function AuthPage() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [form] = Form.useForm<AuthFormValues>();
  const [forgotPasswordForm] = Form.useForm<ForgotPasswordFormValues>();
  const [messageApi, messageContext] = message.useMessage();
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
  const [isSendingResetLink, setIsSendingResetLink] = useState(false);
  const [cooldownSeconds, setCooldownSeconds] = useState(0);

  const { login, registerCustomer, forgotPassword, isLoading, error, clearError } = useAuth();

  const startForgotPasswordCooldown = (seconds = FORGOT_PASSWORD_COOLDOWN_SECONDS) => {
    const expiresAt = Date.now() + seconds * 1000;
    setCooldownSeconds(seconds);
    window.localStorage.setItem(FORGOT_PASSWORD_COOLDOWN_KEY, String(expiresAt));
  };

  useEffect(() => {
    const savedExpiresAt = window.localStorage.getItem(FORGOT_PASSWORD_COOLDOWN_KEY);

    if (!savedExpiresAt) {
      return;
    }

    const expiresAt = Number(savedExpiresAt);

    if (!Number.isFinite(expiresAt)) {
      window.localStorage.removeItem(FORGOT_PASSWORD_COOLDOWN_KEY);
      return;
    }

    const remainingSeconds = Math.ceil((expiresAt - Date.now()) / 1000);

    if (remainingSeconds > 0) {
      setCooldownSeconds(remainingSeconds);
      return;
    }

    window.localStorage.removeItem(FORGOT_PASSWORD_COOLDOWN_KEY);
  }, []);

  useEffect(() => {
    if (cooldownSeconds <= 0) {
      window.localStorage.removeItem(FORGOT_PASSWORD_COOLDOWN_KEY);
      return;
    }

    const timer = window.setInterval(() => {
      setCooldownSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [cooldownSeconds]);

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    clearError();
    form.resetFields();

    if (nextMode !== 'login') {
      setIsForgotPasswordOpen(false);
    }
  };

  const handleSubmit = async (values: AuthFormValues) => {
    try {
      if (mode === 'login') {
        await login({ email: values.email, password: values.password });
      } else {
        await registerCustomer({
          email: values.email,
          password: values.password,
          fullName: values.fullName || '',
          phone: values.phone || undefined,
        });
        messageApi.success('Đăng ký thành công! Vui lòng kiểm tra email để xác thực tài khoản.');
        setMode('login');
        form.setFieldsValue({ email: values.email, password: '' });
      }
    } catch (err) {
      console.error('Auth error:', err);
    }
  };

  const openForgotPasswordModal = () => {
    const currentEmail = form.getFieldValue('email');

    setIsForgotPasswordOpen(true);
    forgotPasswordForm.setFieldsValue({ forgotEmail: currentEmail || '' });
  };

  const closeForgotPasswordModal = () => {
    setIsForgotPasswordOpen(false);
  };

  const handleForgotPasswordSubmit = async (values: ForgotPasswordFormValues) => {
    setIsSendingResetLink(true);

    try {
      await forgotPassword({ email: values.forgotEmail.trim() });
      messageApi.success('Nếu email tồn tại trong hệ thống, chúng tôi đã gửi link đặt lại mật khẩu.');
      startForgotPasswordCooldown();
      setIsForgotPasswordOpen(false);
      forgotPasswordForm.resetFields();
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.status === 429) {
          messageApi.error('Bạn đã gửi quá nhiều yêu cầu, vui lòng thử lại sau.');
          startForgotPasswordCooldown();
          return;
        }

        if (err.status === 400) {
          forgotPasswordForm.setFields([
            { name: 'forgotEmail', errors: ['Email không đúng định dạng. Vui lòng kiểm tra lại.'] },
          ]);
          return;
        }
      }

      messageApi.error('Không thể gửi yêu cầu lúc này. Vui lòng thử lại sau.');
    } finally {
      setIsSendingResetLink(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700&display=swap');

        .auth-root {
          min-height: 100vh;
          font-family: 'Be Vietnam Pro', sans-serif;
          display: flex;
        }

        /* ── LEFT PANEL ── */
        .auth-left {
          width: 420px;
          min-width: 420px;
          background: #0c1421;
          display: flex;
          flex-direction: column;
          padding: 48px 44px;
          position: relative;
          overflow: hidden;
        }
        .auth-left::before {
          content: '';
          position: absolute;
          top: -120px;
          right: -80px;
          width: 340px;
          height: 340px;
          background: radial-gradient(circle, rgba(37,99,235,0.18) 0%, transparent 70%);
          pointer-events: none;
        }
        .auth-left::after {
          content: '';
          position: absolute;
          bottom: -60px;
          left: -60px;
          width: 260px;
          height: 260px;
          background: radial-gradient(circle, rgba(6,182,212,0.10) 0%, transparent 70%);
          pointer-events: none;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 14px;
          text-decoration: none;
          margin-bottom: auto;
        }
        .brand-icon {
          width: 44px;
          height: 44px;
          background: #0f172a;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.12);
          flex-shrink: 0;
        }
        .brand-icon-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .brand-name {
          font-size: 15px;
          font-weight: 700;
          color: #f8fafc;
          line-height: 1.2;
        }
        .brand-sub {
          font-size: 12px;
          color: #64748b;
          margin-top: 2px;
        }

        .left-body {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 40px 0;
        }
        .left-eyebrow {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #60a5fa;
          margin-bottom: 16px;
        }
        .left-headline {
          font-size: 30px !important;
          font-weight: 700 !important;
          color: #f8fafc !important;
          line-height: 1.3 !important;
          margin: 0 0 14px !important;
        }
        .left-desc {
          font-size: 14.5px;
          color: #94a3b8;
          line-height: 1.75;
          margin-bottom: 32px;
        }

        .feature-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 40px;
        }
        .feature-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 13.5px;
          color: #cbd5e1;
          line-height: 1.5;
        }
        .feature-check {
          color: #60a5fa;
          font-size: 15px;
          margin-top: 1px;
          flex-shrink: 0;
        }

        .stats-row {
          display: flex;
          gap: 28px;
          padding-top: 32px;
          border-top: 1px solid rgba(255,255,255,0.07);
        }
        .stat-block {}
        .stat-num {
          font-size: 22px;
          font-weight: 700;
          color: #f8fafc;
          line-height: 1;
        }
        .stat-label {
          font-size: 11.5px;
          color: #64748b;
          margin-top: 4px;
        }

        /* ── RIGHT PANEL ── */
        .auth-right {
          flex: 1;
          background: #f8fafc;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 48px 40px;
        }

        .auth-card {
          width: 100%;
          max-width: 460px;
        }

        .form-header {
          margin-bottom: 28px;
        }
        .form-title {
          font-size: 28px !important;
          font-weight: 700 !important;
          color: #0f172a !important;
          margin: 0 0 8px !important;
        }
        .form-subtitle {
          font-size: 14.5px;
          color: #64748b;
          line-height: 1.65;
        }

        /* Segmented override */
        .auth-switch .ant-tabs-nav {
          margin: 0;
        }
        .auth-switch .ant-tabs-tab {
          padding: 10px 0;
          margin: 0 24px 0 0;
        }
        .auth-switch .ant-tabs-tab-btn {
          font-weight: 600;
          font-size: 14px;
          color: #64748b;
        }
        .auth-switch .ant-tabs-tab-active .ant-tabs-tab-btn {
          color: #0f172a !important;
        }
        .auth-switch .ant-tabs-ink-bar {
          height: 3px;
          border-radius: 999px;
        }

        /* Input override */
        .auth-form .ant-form-item-label > label {
          font-size: 13px;
          font-weight: 600;
          color: #334155;
        }
        .auth-form .ant-input-affix-wrapper,
        .auth-form .ant-input {
          border-radius: 12px;
          border-color: #dbe4f0;
          background: #ffffff !important;
          font-size: 14px;
        }
        .auth-form .ant-input-affix-wrapper .ant-input {
          background: transparent !important;
        }
        .auth-form .ant-input-affix-wrapper .ant-input-prefix,
        .auth-form .ant-input-affix-wrapper .ant-input-suffix {
          color: #94a3b8;
        }
        .auth-form .ant-input-affix-wrapper:hover,
        .auth-form .ant-input:hover {
          border-color: #3b82f6;
        }
        .auth-form .ant-input-affix-wrapper-focused,
        .auth-form .ant-input:focus {
          border-color: #3b82f6 !important;
          box-shadow: 0 0 0 3px rgba(59,130,246,0.14) !important;
        }

        .auth-form .ant-input,
        .auth-form .ant-input-password,
        .auth-form .ant-input-affix-wrapper {
          min-height: 48px;
        }

        .submit-btn {
          height: 50px !important;
          border-radius: 12px !important;
          font-weight: 600 !important;
          font-size: 15px !important;
          background: linear-gradient(135deg, #2563eb, #1d4ed8) !important;
          border: none !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 6px;
          transition: all 0.2s !important;
          box-shadow: 0 6px 18px rgba(37,99,235,0.30) !important;
        }
        .submit-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 9px 24px rgba(37,99,235,0.35) !important;
        }

        .footer-note {
          text-align: center;
          font-size: 12px;
          color: #94a3b8;
          margin-top: 20px;
          line-height: 1.6;
        }

        .forgot-trigger {
          margin-top: 10px;
          padding: 0;
          font-size: 13px;
          color: #2563eb;
          font-weight: 500;
        }

        .forgot-modal .ant-modal-content {
          border-radius: 14px;
          padding: 20px;
        }

        .forgot-modal .ant-modal-header {
          margin-bottom: 10px;
        }

        .forgot-modal .ant-modal-title {
          font-weight: 700;
          color: #0f172a;
        }

        .forgot-panel-title {
          margin: 0 0 10px !important;
          font-size: 13px;
          color: #475569;
          line-height: 1.6;
        }

        .forgot-submit {
          height: 42px !important;
          border-radius: 10px !important;
          font-weight: 600 !important;
        }
        .footer-note a {
          color: #64748b;
          text-decoration: underline;
          text-underline-offset: 2px;
        }

        @media (max-width: 860px) {
          .auth-root { flex-direction: column; }
          .auth-left {
            width: 100%;
            min-width: unset;
            padding: 32px 28px;
          }
          .left-body { padding: 28px 0; }
          .stats-row { gap: 20px; }
          .auth-right { padding: 32px 20px; }
        }
      `}</style>

      {messageContext}

      <ConfigProvider
        theme={{
          token: {
            colorPrimary: '#2563eb',
            borderRadius: 12,
            fontSize: 14,
          },
          components: {
            Input: {
              controlHeightLG: 48,
              activeBorderColor: '#3b82f6',
              hoverBorderColor: '#3b82f6',
            },
            Button: {
              controlHeightLG: 50,
              fontWeight: 600,
            },
            Segmented: {
              itemSelectedBg: '#ffffff',
              itemColor: '#475569',
              itemSelectedColor: '#0f172a',
            },
          },
        }}
      >
      <div className="auth-root">
        {/* ── LEFT ── */}
        <div className="auth-left">
          <Link href="/" className="brand-logo">
            <div className="brand-icon">
              <Image
                src="/assets/images/avatar.jpg"
                alt="Logo Thiệp Thanh Bình"
                width={44}
                height={44}
                className="brand-icon-img"
                priority
              />
            </div>
            <div>
              <div className="brand-name">Thiệp Thanh Bình</div>
              <div className="brand-sub">Nền tảng thiệp mời online</div>
            </div>
          </Link>

          <div className="left-body">
            <div className="left-eyebrow">Giải pháp cho doanh nghiệp</div>
            <Typography.Title className="left-headline">
              Vận hành thiệp mời<br />chuyên nghiệp hơn
            </Typography.Title>
            <p className="left-desc">
              Tập trung toàn bộ dữ liệu khách hàng, mẫu thiệp và trạng thái đơn hàng trên một nền tảng thống nhất — dành cho doanh nghiệp phát triển.
            </p>

            <div className="feature-list">
              {FEATURES.map((f) => (
                <div key={f} className="feature-item">
                  <CheckCircleFilled className="feature-check" />
                  <span>{f}</span>
                </div>
              ))}
            </div>

            <div className="stats-row">
              <div className="stat-block">
                <div className="stat-num">99.9%</div>
                <div className="stat-label">Tỉ lệ hoạt động</div>
              </div>
              <div className="stat-block">
                <div className="stat-num">500+</div>
                <div className="stat-label">Doanh nghiệp</div>
              </div>
              <div className="stat-block">
                <div className="stat-num">24/7</div>
                <div className="stat-label">Hỗ trợ</div>
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div className="auth-right">
          <div className="auth-card">
            <div className="form-header">
              <Typography.Title className="form-title">
                {mode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản'}
              </Typography.Title>
              <p className="form-subtitle">
                {mode === 'login'
                  ? 'Chào mừng trở lại! Vui lòng nhập thông tin của bạn.'
                  : 'Bắt đầu dùng thử miễn phí — không cần thẻ tín dụng.'}
              </p>
            </div>

            {/* <div className="auth-switch" style={{ marginBottom: 24 }}>
              <Tabs
                activeKey={mode}
                onChange={(key) => switchMode(key as AuthMode)}
                items={[
                  { key: 'login', label: 'Đăng nhập' },
                  { key: 'register', label: 'Đăng ký' },
                ]}
              />
            </div> */}

            {error && (
              <Alert
                type="error"
                showIcon
                message={error}
                style={{ marginBottom: 20, borderRadius: 10 }}
              />
            )}

            <Form<AuthFormValues>
              form={form}
              layout="vertical"
              requiredMark={false}
              size="large"
              onFinish={handleSubmit}
              onValuesChange={() => { if (error) clearError(); }}
              className="auth-form"
            >
              {mode === 'register' && (
                <>
                  <Form.Item
                    label="Họ và tên"
                    name="fullName"
                    rules={[
                      { required: true, message: 'Vui lòng nhập họ và tên' },
                      { min: 2, message: 'Họ và tên phải có ít nhất 2 ký tự' },
                    ]}
                  >
                    <Input prefix={<UserOutlined style={{ color: '#94a3b8' }} />} placeholder="Nguyễn Minh Anh" allowClear />
                  </Form.Item>

                  <Form.Item
                    label="Số điện thoại"
                    name="phone"
                    rules={[
                      { pattern: /^(0|\+84)\d{9,10}$/, message: 'Số điện thoại không hợp lệ' },
                    ]}
                  >
                    <Input prefix={<PhoneOutlined style={{ color: '#94a3b8' }} />} placeholder="0901 234 567" allowClear />
                  </Form.Item>
                </>
              )}

              <Form.Item
                label="Email"
                name="email"
                rules={[
                  { required: true, message: 'Vui lòng nhập email' },
                  { type: 'email', message: 'Định dạng email không hợp lệ' },
                ]}
              >
                <Input prefix={<MailOutlined style={{ color: '#94a3b8' }} />} placeholder="tenban@email.com" allowClear />
              </Form.Item>

              <Form.Item
                label={
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                    <span>Mật khẩu</span>
                    {/* {mode === 'login' && (
                      <Link href="/forgot-password" style={{ fontSize: 12, color: '#2563eb', fontWeight: 500 }}>
                        Quên mật khẩu?
                      </Link>
                    )} */}
                  </div>
                }
                name="password"
                rules={[
                  { required: true, message: 'Vui lòng nhập mật khẩu' },
                  { min: 6, message: 'Mật khẩu tối thiểu 6 ký tự' },
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined style={{ color: '#94a3b8' }} />}
                  placeholder="Tối thiểu 6 ký tự"
                />
              </Form.Item>

              <Form.Item style={{ marginBottom: 0, marginTop: 8 }}>
                <Button
                  htmlType="submit"
                  type="primary"
                  block
                  loading={isLoading}
                  className="submit-btn"
                  icon={!isLoading && <ArrowRightOutlined />}
                  iconPosition="end"
                >
                  {mode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản miễn phí'}
                </Button>
              </Form.Item>
            </Form>

            {mode === 'login' && (
              <>
                <Button type="link" className="forgot-trigger" onClick={openForgotPasswordModal}>
                  Quên mật khẩu?
                </Button>
              </>
            )}

            <Modal
              title="Quên mật khẩu"
              open={isForgotPasswordOpen}
              onCancel={closeForgotPasswordModal}
              footer={null}
              className="forgot-modal"
              centered
            >
              <Typography.Paragraph className="forgot-panel-title">
                Nhập email đăng ký để nhận liên kết đặt lại mật khẩu.
              </Typography.Paragraph>

              <Form<ForgotPasswordFormValues>
                form={forgotPasswordForm}
                layout="vertical"
                requiredMark={false}
                onFinish={handleForgotPasswordSubmit}
              >
                <Form.Item
                  name="forgotEmail"
                  style={{ marginBottom: 10 }}
                  rules={[
                    { required: true, message: 'Vui lòng nhập email' },
                    { type: 'email', message: 'Định dạng email không hợp lệ' },
                  ]}
                >
                  <Input
                    size="large"
                    prefix={<MailOutlined style={{ color: '#94a3b8' }} />}
                    placeholder="tenban@email.com"
                    allowClear
                  />
                </Form.Item>

                <Form.Item style={{ marginBottom: 0 }}>
                  <Button
                    type="default"
                    htmlType="submit"
                    className="forgot-submit"
                    block
                    loading={isSendingResetLink}
                    disabled={cooldownSeconds > 0}
                  >
                    {cooldownSeconds > 0
                      ? `Gửi lại sau ${cooldownSeconds}s`
                      : 'Gửi link đặt lại mật khẩu'}
                  </Button>
                </Form.Item>
              </Form>
            </Modal>

            {/* <Divider style={{ margin: '20px 0', borderColor: '#e2e8f0' }}>
              <span style={{ fontSize: 12, color: '#94a3b8' }}>
                {mode === 'login' ? 'Chưa có tài khoản?' : 'Đã có tài khoản?'}
              </span>
            </Divider> */}

            {/* <Button
              block
              size="large"
              onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}
              style={{
                borderRadius: 10,
                borderColor: '#e2e8f0',
                fontWeight: 500,
                color: '#374151',
                height: 44,
              }}
            >
              {mode === 'login' ? 'Đăng ký miễn phí' : 'Đăng nhập ngay'}
            </Button> */}

            <p className="footer-note">
              Bằng việc tiếp tục, bạn đồng ý với{' '}
              <a href="#">điều khoản sử dụng</a> và{' '}
              <a href="#">chính sách bảo mật</a> của chúng tôi.
            </p>
          </div>
        </div>
      </div>
      </ConfigProvider>
    </>
  );
}