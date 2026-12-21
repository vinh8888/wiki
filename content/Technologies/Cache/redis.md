# Redis & Caching

## Redis và Memcached khác nhau thế nào?

| Tiêu chí | Redis | Memcached |
|---|---|---|
| Dữ liệu | String, Hash, List, Set, Sorted Set, Stream... | Cache key-value đơn giản |
| Persistence | Có thể cấu hình RDB/AOF | Chủ yếu cache trong RAM, không persistence tích hợp tương đương |
| Replication | Có replication tích hợp | Không có replication tích hợp tương đương |
| Use case | Cache, rate limit, leaderboard, queue/stream | Cache object hoặc response đơn giản |

**Ví dụ:** Leaderboard theo điểm dùng Redis Sorted Set; cache HTML fragment đơn giản có thể dùng Memcached.

**Kết luận:** Chọn theo yêu cầu dữ liệu, vận hành và chi phí; không mặc định Redis luôn nhanh hơn.

## Cache-aside pattern là gì?

1. Đọc cache theo key.
2. Nếu miss, đọc database rồi ghi cache với TTL.
3. Khi update database, xóa hoặc cập nhật cache tương ứng.

**Ví dụ:** `product:123` có TTL 5 phút. Cần xử lý stale data và cache stampede khi key hết hạn.

## `SET` và `HSET` khác nhau thế nào?

`SET user:1 "Vinh"` ghi một string value. `HSET user:1 name "Vinh" role "developer"` ghi các field trong hash.

**Lưu ý:** Chọn cấu trúc theo kiểu truy cập dữ liệu, không chỉ theo kích thước.
