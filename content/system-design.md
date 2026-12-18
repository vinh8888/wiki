# System Design

## CAP theorem là gì?

Khi có network partition, hệ phân tán phải đánh đổi giữa consistency và availability theo định nghĩa CAP. Không nên hiểu là luôn chỉ được chọn hai trong ba thuộc tính ở mọi thời điểm.

**Ví dụ:** Một hệ thống ưu tiên consistency có thể từ chối một số request trong thời gian partition để tránh trả dữ liệu không nhất quán.

## Rate limiting hoạt động thế nào?

Các thuật toán phổ biến: fixed window, sliding window, token bucket. Token bucket cho phép burst có kiểm soát.

**Ví dụ:** API cho phép 100 requests/phút/user, dùng Redis để đếm hoặc triển khai token bucket atomically; trả HTTP 429 khi vượt giới hạn.

## Saga pattern là gì?

Saga chia giao dịch phân tán thành các local transaction và bước bù (compensation) khi thất bại.

**Ví dụ:** Đặt hàng → trừ tồn kho → thanh toán; nếu thanh toán lỗi, phát sự kiện hoàn tồn kho. Compensation không nhất thiết là rollback ACID.
