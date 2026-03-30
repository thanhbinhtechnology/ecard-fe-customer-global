"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Alert,
  Card,
  Col,
  Empty,
  Row,
  Space,
  Spin,
  Statistic,
  Table,
  Tag,
  Typography,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  MessageOutlined,
  TeamOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { ApiError } from "@/lib/api/core/ApiError";
import { WeddingResponsesService } from "@/lib/api/services/WeddingResponsesService";

export type GreetingItem = {
  id: string;
  name: string;
  join: string;
  place: string;
  count: string;
  person?: string | null;
  message?: string | null;
  createdAt: string;
};

export type GreetingCardMeta = {
  id: string;
  slug: string;
  name: string | null;
  status: string;
};

function unwrapPayload(res: unknown): { card: GreetingCardMeta; data: GreetingItem[] } {
  const r = res as Record<string, unknown>;
  const inner = (r?.data ?? {}) as Record<string, unknown>;
  const card = inner?.card as GreetingCardMeta;
  const data = (inner?.data ?? []) as GreetingItem[];
  return { card, data: Array.isArray(data) ? data : [] };
}

function formatWhen(iso: string) {
  try {
    return new Date(iso).toLocaleString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

function isAttending(join: string) {
  return join?.trim().toLowerCase() === "có";
}

function parseGuestCount(count: string): number {
  const n = Number.parseInt(String(count ?? "").trim(), 10);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

function computeGreetingStats(items: GreetingItem[]) {
  let attendingResponses = 0;
  let notAttendingResponses = 0;
  let totalGuests = 0;
  let guestsTrai = 0;
  let guestsGai = 0;
  let guestsBoth = 0;
  let responsesTrai = 0;
  let responsesGai = 0;
  let responsesBoth = 0;

  for (const item of items) {
    const attending = isAttending(item.join);
    if (attending) {
      attendingResponses += 1;
      const n = parseGuestCount(item.count);
      totalGuests += n;
      const p = item.place?.trim() ?? "";
      if (p === "Nhà trai") {
        responsesTrai += 1;
        guestsTrai += n;
      } else if (p === "Nhà gái") {
        responsesGai += 1;
        guestsGai += n;
      } else if (p === "Cả hai") {
        responsesBoth += 1;
        guestsBoth += n;
      }
    } else if (item.join?.trim().toLowerCase() === "không") {
      notAttendingResponses += 1;
    }
  }

  return {
    totalMessages: items.length,
    attendingResponses,
    notAttendingResponses,
    totalGuests,
    guestsTrai,
    guestsGai,
    guestsBoth,
    responsesTrai,
    responsesGai,
    responsesBoth,
  };
}

export function CustomerCardGreetingsView({ slug }: { slug: string }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [card, setCard] = useState<GreetingCardMeta | null>(null);
  const [items, setItems] = useState<GreetingItem[]>([]);

  const load = useCallback(async () => {
    const trimmed = slug?.trim();
    if (!trimmed) {
      setError("Thiếu slug thiệp.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      try {
        const res = await WeddingResponsesService.weddingResponseControllerFindByCustomerCardSlugProtected({
          cardSlug: trimmed,
        });
        const { card: c, data } = unwrapPayload(res);
        setCard(c);
        setItems(data);
        return;
      } catch (e) {
        if (e instanceof ApiError && (e.status === 401 || e.status === 403)) {
          const pub = await WeddingResponsesService.weddingResponseControllerFindByCustomerCardSlugPublic({
            cardSlug: trimmed,
          });
          const { card: c, data } = unwrapPayload(pub);
          setCard(c);
          setItems(data);
          return;
        }
        throw e;
      }
    } catch (e) {
      const msg =
        e instanceof ApiError
          ? (e.body?.message as string) || e.message || "Không tải được danh sách."
          : "Không tải được danh sách.";
      setError(msg);
      setCard(null);
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    load();
  }, [load]);

  const title = card?.name?.trim() || card?.slug || "Thiệp";

  const stats = useMemo(() => computeGreetingStats(items), [items]);

  const columns: ColumnsType<GreetingItem> = useMemo(
    () => [
      {
        title: "STT",
        key: "stt",
        width: 56,
        align: "center",
        render: (_v, _r, index) => index + 1,
      },
      {
        title: "Họ tên",
        dataIndex: "name",
        key: "name",
        width: 150,
        ellipsis: true,
        render: (name: string) => (
          <Space size={6}>
            <UserOutlined className="text-gray-400 shrink-0" />
            <Typography.Text strong className="text-sm">
              {name}
            </Typography.Text>
          </Space>
        ),
      },
      {
        title: "Tham dự",
        dataIndex: "join",
        key: "join",
        width: 96,
        render: (join: string) => (
          <Tag color={isAttending(join) ? "green" : "default"}>{join?.trim() || "—"}</Tag>
        ),
      },
      {
        title: "Địa điểm",
        dataIndex: "place",
        key: "place",
        width: 108,
        ellipsis: true,
        render: (place: string) => {
          const p = place?.trim();
          if (!p || p === "Không tham dự") {
            return <Typography.Text type="secondary">—</Typography.Text>;
          }
          const color =
            p === "Nhà trai" ? "blue" : p === "Nhà gái" ? "magenta" : p === "Cả hai" ? "purple" : "cyan";
          return <Tag color={color}>{p}</Tag>;
        },
      },
      {
        title: "Số khách",
        dataIndex: "count",
        key: "count",
        width: 100,
        align: "center",
        render: (count: string, record) =>
          isAttending(record.join) ? (
            <Tag color="blue">
              {count} khách
            </Tag>
          ) : (
            <Typography.Text type="secondary">—</Typography.Text>
          ),
      },
      {
        title: "Đi cùng",
        dataIndex: "person",
        key: "person",
        width: 130,
        ellipsis: true,
        render: (person: string | null | undefined) =>
          person?.trim() ? (
            <Tag color="purple" className="max-w-full">
              <span className="inline-block max-w-[8rem] truncate align-bottom">{person}</span>
            </Tag>
          ) : (
            <Typography.Text type="secondary">—</Typography.Text>
          ),
      },
      {
        title: "Lời chúc",
        dataIndex: "message",
        key: "message",
        ellipsis: true,
        render: (msg: string | null | undefined) =>
          msg?.trim() ? (
            <Typography.Paragraph
              className="!mb-0 max-w-[14rem] text-gray-700 text-sm whitespace-pre-wrap"
              ellipsis={{ rows: 2, tooltip: msg }}
            >
              {msg}
            </Typography.Paragraph>
          ) : (
            <Typography.Text type="secondary">—</Typography.Text>
          ),
      },
      {
        title: "Gửi lúc",
        dataIndex: "createdAt",
        key: "createdAt",
        width: 148,
        render: (iso: string) => (
          <Typography.Text type="secondary" className="text-xs whitespace-nowrap">
            {formatWhen(iso)}
          </Typography.Text>
        ),
      },
    ],
    [],
  );

  return (
    <div className="min-h-screen bg-[#f5f6f8] py-8 px-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="text-center space-y-1">
          <Typography.Title level={2} className="!mb-0 !font-semibold text-gray-900">
            Lời chúc & xác nhận
          </Typography.Title>
          <Typography.Text type="secondary" className="text-base">
            {title}
          </Typography.Text>
        </div>

        {error && (
          <Alert
            type="error"
            showIcon
            message="Không thể hiển thị danh sách"
            description={error}
          />
        )}

        <Spin spinning={loading}>
          {!loading && !error && items.length === 0 ? (
            <Card className="rounded-2xl shadow-sm border-gray-200/80">
              <Empty description="Chưa có lời chúc nào" />
            </Card>
          ) : null}

          {!loading && !error && items.length > 0 ? (
            <>
              <Card className="rounded-2xl shadow-sm border-gray-200/80 overflow-hidden">
                <Typography.Title level={5} className="!mt-0 !mb-4 text-gray-800">
                  Tổng quan
                </Typography.Title>
                <Row gutter={[16, 16]}>
                  <Col xs={12} md={6}>
                    <Card size="small" className="h-full border-blue-100 bg-blue-50/60">
                      <Statistic
                        title="Tổng lời chúc"
                        value={stats.totalMessages}
                        prefix={<MessageOutlined className="text-blue-500" />}
                      />
                    </Card>
                  </Col>
                  <Col xs={12} md={6}>
                    <Card size="small" className="h-full border-green-100 bg-green-50/50">
                      <Statistic
                        title="Xác nhận tham dự"
                        value={stats.attendingResponses}
                        prefix={<CheckCircleOutlined className="text-green-600" />}
                      />
                    </Card>
                  </Col>
                  <Col xs={12} md={6}>
                    <Card size="small" className="h-full border-gray-200 bg-gray-50/80">
                      <Statistic
                        title="Không tham dự"
                        value={stats.notAttendingResponses}
                        prefix={<CloseCircleOutlined className="text-gray-500" />}
                      />
                    </Card>
                  </Col>
                  <Col xs={12} md={6}>
                    <Card size="small" className="h-full border-indigo-100 bg-indigo-50/50">
                      <Statistic
                        title="Tổng số khách (dự kiến)"
                        value={stats.totalGuests}
                        prefix={<TeamOutlined className="text-indigo-500" />}
                      />
                    </Card>
                  </Col>
                </Row>

                <Typography.Text type="secondary" className="block mt-5 mb-2 text-xs uppercase tracking-wide">
                  Theo địa điểm (chỉ phiếu tham dự)
                </Typography.Text>
                <Row gutter={[16, 16]}>
                  <Col xs={24} sm={8}>
                    <div className="rounded-xl border border-blue-100 bg-blue-50/40 px-4 py-3">
                      <div className="text-xs font-medium text-blue-800/90">Nhà trai</div>
                      <div className="mt-1 text-lg font-semibold text-gray-900">
                        {stats.responsesTrai}{" "}
                        <span className="text-sm font-normal text-gray-500">phiếu</span>
                      </div>
                      <div className="text-sm text-gray-600">{stats.guestsTrai} khách</div>
                    </div>
                  </Col>
                  <Col xs={24} sm={8}>
                    <div className="rounded-xl border border-pink-100 bg-pink-50/40 px-4 py-3">
                      <div className="text-xs font-medium text-pink-900/80">Nhà gái</div>
                      <div className="mt-1 text-lg font-semibold text-gray-900">
                        {stats.responsesGai}{" "}
                        <span className="text-sm font-normal text-gray-500">phiếu</span>
                      </div>
                      <div className="text-sm text-gray-600">{stats.guestsGai} khách</div>
                    </div>
                  </Col>
                  <Col xs={24} sm={8}>
                    <div className="rounded-xl border border-purple-100 bg-purple-50/40 px-4 py-3">
                      <div className="text-xs font-medium text-purple-900/80">Cả hai</div>
                      <div className="mt-1 text-lg font-semibold text-gray-900">
                        {stats.responsesBoth}{" "}
                        <span className="text-sm font-normal text-gray-500">phiếu</span>
                      </div>
                      <div className="text-sm text-gray-600">{stats.guestsBoth} khách</div>
                    </div>
                  </Col>
                </Row>
              </Card>

              <Card
                className="rounded-2xl shadow-sm border-gray-200/80"
                title={
                  <Space>
                    <MessageOutlined className="text-blue-500" />
                    <span>Danh sách chi tiết ({items.length})</span>
                  </Space>
                }
              >
                <Table<GreetingItem>
                  rowKey="id"
                  columns={columns}
                  dataSource={items}
                  pagination={{
                    pageSize: 10,
                    showSizeChanger: true,
                    pageSizeOptions: [10, 20, 50],
                    showTotal: (t) => `${t} mục`,
                  }}
                  scroll={{ x: 960 }}
                  size="middle"
                />
              </Card>
            </>
          ) : null}
        </Spin>
      </div>
    </div>
  );
}
