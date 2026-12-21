# Spring Annotation

## `@Component`, `@Service`, `@Repository` khác nhau thế nào?

Cả ba đều đánh dấu class để Spring phát hiện khi component scanning. `@Service` diễn đạt business logic; `@Repository` dành cho persistence và có thể tham gia cơ chế dịch exception; `@Component` là nhãn tổng quát.

**Ví dụ:** `OrderService` dùng `@Service`, `OrderRepository` dùng `@Repository`.

## `@Transactional` hoạt động thế nào?

Spring thường dùng AOP proxy để mở transaction trước khi gọi method và commit hoặc rollback sau đó. Theo mặc định, rollback cho unchecked exception và `Error`, không tự rollback cho checked exception.

**Ví dụ:** Tạo đơn hàng và ghi chi tiết đơn hàng trong cùng một transaction. Nếu lỗi runtime xảy ra, các thay đổi database trong transaction được rollback.

**Lưu ý phỏng vấn:** Self-invocation (method cùng class gọi nhau) thường không đi qua proxy nên annotation trên method được gọi có thể không có hiệu lực.
